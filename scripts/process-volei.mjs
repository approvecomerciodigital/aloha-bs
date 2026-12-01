/**
 * Vôlei "dentro da Aloha": a foto de vôlei de praia (Unsplash) ganha a parede
 * com o mural "Aloha" no lugar do céu, e o logo Aloha na camisa amarela e preta.
 *
 *   node scripts/process-volei.mjs
 *
 * O céu é recortado por luminosidade (claro e sem cor): jogadores, bola, rede
 * e a faixa amarela ficam intactos por cima do mural.
 */
import sharp from "sharp";
import path from "node:path";

const W = 1600;
const SRC = "referencias/unsplash/volei-action.jpg";
const OUT = "public/media/sport-volei-aloha.webp";

const photo = sharp(SRC).resize({ width: W });
const { data: px, info } = await photo.clone().removeAlpha().raw().toBuffer({ resolveWithObject: true });
const H = info.height;
const s = W / 900; // coordenadas medidas na prévia de 900px

/* ── 1. máscara do céu ── */
const horizon = Math.round(0.6 * H); // topo da estrutura do fundo (o telhado não entra: é escuro/colorido)
// áreas protegidas (camisa branca do bloqueador, cabeças/braços claros)
// tronco (camisa branca) do bloqueador — único ponto claro que encosta no céu
const protect = [[320, 326, 364, 362]].map(([x0, y0, x1, y1]) => [x0 * s, y0 * s, x1 * s, y1 * s]);
const mask = Buffer.alloc(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = max ? (max - min) / max : 0;
    // à esquerda, atrás das árvores, o céu desce mais: a parede também
    const hz = x < 115 * s ? Math.round(0.67 * H) : horizon;
    let sky = y < hz && lum > 138 && sat < 0.2;
    if (sky && protect.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1)) sky = false;
    // suaviza a transição perto do horizonte
    mask[y * W + x] = sky ? 255 : 0;
  }
}
const maskPng = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(1.2).png().toBuffer();

/* ── 2. parede com o mural (aula.jpg), ampliada e levemente desfocada ── */
const k = W / 672; // a arte do mural cobre a largura toda
const plateFull = await sharp("referencias/instagram/aula.jpg")
  .extract({ left: 730, top: 0, width: 672, height: 700 })
  .resize({ width: W, kernel: "lanczos3" })
  .median(3)
  .clahe({ width: 90, height: 90, maxSlope: 3 })
  .modulate({ saturation: 1.2 })
  .blur(2.2) // fundo fora de foco: os jogadores ficam nítidos na frente
  .toBuffer();
const offset = Math.round(268 * k - 40); // topo do triângulo do logo pintado logo abaixo do topo da foto
const plate = await sharp(plateFull).extract({ left: 0, top: offset, width: W, height: H }).toBuffer();
// junta: alpha da parede = máscara do céu (montado pixel a pixel)
const plateRaw = await sharp(plate).removeAlpha().raw().toBuffer();
const maskRaw = await sharp(maskPng).extractChannel(0).raw().toBuffer();
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  rgba[i * 4] = plateRaw[i * 3];
  rgba[i * 4 + 1] = plateRaw[i * 3 + 1];
  rgba[i * 4 + 2] = plateRaw[i * 3 + 2];
  rgba[i * 4 + 3] = maskRaw[i];
}
const plateRgba = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();

/* ── 3. logo Aloha na camisa (no lugar de "1 RUS") ── */
const jersey = { x: 506 * s, y: 284 * s, w: 52 * s, h: 50 * s };
const patch = await sharp(SRC)
  .resize({ width: W })
  .extract({ left: Math.round(jersey.x - 70 * s * 0.2), top: Math.round(jersey.y + jersey.h + 2 * s), width: Math.round(jersey.w), height: Math.round(jersey.h) })
  .blur(6)
  .png()
  .toBuffer();
const feather = Buffer.from(
  `<svg width="${Math.round(jersey.w)}" height="${Math.round(jersey.h)}"><defs><radialGradient id="f"><stop offset="0.62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#f)"/></svg>`,
);
const patchSoft = await sharp(patch).ensureAlpha().composite([{ input: feather, blend: "dest-in" }]).png().toBuffer();
const lw = Math.round(jersey.w * 0.95);
const logoBuf = await sharp("public/brand/logo-white.png").resize({ width: lw }).rotate(-6, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const lm = await sharp(logoBuf).metadata();
const logoInk = await sharp({ create: { width: lm.width, height: lm.height, channels: 4, background: { r: 22, g: 20, b: 24, alpha: 0.9 } } })
  .composite([{ input: logoBuf, blend: "dest-in" }])
  .blur(0.4)
  .png()
  .toBuffer();

const result = await sharp(SRC)
  .resize({ width: W })
  .composite([
    { input: plateRgba, left: 0, top: 0 },
    { input: patchSoft, left: Math.round(jersey.x), top: Math.round(jersey.y) },
    { input: logoInk, left: Math.round(jersey.x + jersey.w / 2 - lm.width / 2), top: Math.round(jersey.y + jersey.h / 2 - lm.height / 2) },
  ])
  .modulate({ saturation: 1.06 })
  .sharpen({ sigma: 0.5 })
  .webp({ quality: 86 })
  .toFile(path.resolve(OUT));
console.log("ok", result.width, result.height);
