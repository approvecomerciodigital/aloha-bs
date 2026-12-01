/**
 * Trata as mídias originais do Instagram @aloha.bs (em referencias/instagram)
 * e gera as versões otimizadas usadas pelo site em public/media.
 *
 *   npm run media
 *
 * Cada recorte evita os textos das artes de divulgação para sobrar só a
 * fotografia: mural, areia, bola, raquetes, comida, arena e o Niltão.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "referencias/instagram";
const OUT = "public/media";
await mkdir(OUT, { recursive: true });
await mkdir("public/brand", { recursive: true });

const src = (f) => path.join(SRC, f);

/** Recorte fotográfico: realce leve, nitidez e WebP de alta qualidade. */
async function photo(name, file, box, { width, quality = 84, sharpen = 0.9, sat = 1.06 } = {}) {
  let img = sharp(src(file)).extract(box);
  if (width) img = img.resize({ width, kernel: "lanczos3" });
  await img
    .modulate({ saturation: sat })
    .sharpen({ sigma: sharpen })
    .webp({ quality, smartSubsample: true })
    .toFile(path.join(OUT, `${name}.webp`));
  // versão minúscula para o placeholder desfocado
  const tiny = await sharp(src(file)).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
  return [name, `data:image/webp;base64,${tiny.toString("base64")}`];
}

/** Foto de banco (referencias/unsplash): só redimensiona e comprime. */
async function stock(name, file, width) {
  const f = path.join("referencias/unsplash", file);
  await sharp(f).resize({ width, kernel: "lanczos3" }).sharpen({ sigma: 0.5 }).webp({ quality: 82, smartSubsample: true }).toFile(path.join(OUT, `${name}.webp`));
  const tiny = await sharp(f).resize(24).webp({ quality: 40 }).toBuffer();
  return [name, `data:image/webp;base64,${tiny.toString("base64")}`];
}

const blur = Object.fromEntries(
  await Promise.all([
    // Vista aérea da arena ao pôr do sol: quadras, bar e a cidade.
    photo("arena-aerial", "kids.jpg", { left: 0, top: 368, width: 1440, height: 452 }, { sharpen: 0.7 }),
    // Só o lado do bar (luzes, mesas e cobertura).
    photo("bar-lights", "kids.jpg", { left: 640, top: 540, width: 800, height: 330 }, { width: 1200, sharpen: 1 }),
    // Mural "Aloha" em destaque (seção de boas-vindas): enquadrado na arte, ampliado e realçado.
    // Mural "Aloha" com o pôr do sol pintado, rede e prédio.
    photo("mural", "aula.jpg", { left: 730, top: 0, width: 672, height: 660 }, { sharpen: 0.8 }),
    // Raquetes na areia + bolinha (sem a bola de futevôlei).
    photo("rackets", "aula.jpg", { left: 716, top: 620, width: 686, height: 760 }),
    // Aulas: cena original inteira — prédio, mural "Aloha", areia e raquetes.
    photo("aula-scene", "aula.jpg", { left: 730, top: 0, width: 672, height: 1380 }, { sharpen: 1 }),
    // Cena completa (mural + areia + equipamentos) — usada em retrato no mobile.
    photo("court-still", "dayuse.jpg", { left: 0, top: 360, width: 1024, height: 470 }, { sharpen: 0.8 }),
    // Niltão, o "rei do Day Use".
    photo("niltao", "niltao.jpg", { left: 520, top: 300, width: 568, height: 1044 }),
    // Cozinha.
    photo("food-contrafile", "almoco.jpg", { left: 40, top: 690, width: 660, height: 262 }, { width: 1100 }),
    photo("food-frango", "almoco.jpg", { left: 770, top: 636, width: 632, height: 312 }, { width: 1100 }),
    photo("food-chips", "almoco.jpg", { left: 66, top: 1196, width: 586, height: 420 }, { width: 1000 }),
    photo("food-prato", "reel_delivery.jpg", { left: 0, top: 380, width: 640, height: 460 }, { width: 960, sharpen: 1.2 }),
    // Espaço Kids (render divulgado pela Aloha).

    // Fotos de nicho em alta resolução (Unsplash License — uso comercial livre).
    stock("hero-sunset", "sunset-silhouettes.jpg", 2200),
    stock("hero-sunset-m", "sunset-block.jpg", 1100),
    stock("dayuse-bg", "sunset-net.jpg", 2000),
    stock("sport-futevolei", "beach-game.jpg", 1600),
    stock("sport-volei", "volei-action.jpg", 1600),
    stock("sport-funcional", "sunset-spike.jpg", 1200),
    stock("aula-beachtennis", "beachtennis.jpg", 1400),
  ]),
);

/* ── Mural "Aloha" em destaque (seção de boas-vindas): enquadrado na arte,
      ampliado e com contraste local (CLAHE) + nitidez para as letras saltarem ── */
{
  const box = { left: 736, top: 205, width: 666, height: 440 };
  await sharp(src("aula.jpg"))
    .extract(box)
    .median(3)
    .resize({ width: 1500, kernel: "lanczos3" })
    .clahe({ width: 90, height: 90, maxSlope: 3 })
    .modulate({ saturation: 1.25, brightness: 1.03 })
    .sharpen({ sigma: 1.6, m1: 1, m2: 3 })
    .webp({ quality: 88 })
    .toFile(path.join(OUT, "mural-hd.webp"));
  const tiny = await sharp(src("aula.jpg")).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
  blur["mural-hd"] = `data:image/webp;base64,${tiny.toString("base64")}`;
}

/* ── Espaço Kids: playground inteiro, cortado logo acima do "Em breve" da arte ── */
{
  const box = { left: 60, top: 800, width: 1340, height: 486 };
  await sharp(src("kids.jpg")).extract(box).modulate({ saturation: 1.06 }).sharpen({ sigma: 0.8 }).webp({ quality: 86 }).toFile(path.join(OUT, "kids-playground-full.webp"));
  const tiny = await sharp(src("kids.jpg")).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
  blur["kids-playground-full"] = `data:image/webp;base64,${tiny.toString("base64")}`;
}

/* ── Logo: vira máscara alfa branca a partir da versão branca sobre escuro ── */
{
  const W = 1080;
  const { data, info } = await sharp(src("kids.jpg"))
    .extract({ left: 582, top: 1618, width: 266, height: 180 })
    .resize({ width: W, kernel: "lanczos3" })
    .greyscale()
    .blur(1.1)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i];
    // curva íngreme = bordas limpas, quase vetoriais
    const a = Math.max(0, Math.min(255, ((v - 105) / 60) * 255));
    rgba[i * 4] = rgba[i * 4 + 1] = rgba[i * 4 + 2] = 255;
    rgba[i * 4 + 3] = a;
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .png({ compressionLevel: 9 })
    .toFile("public/brand/logo-white.png");
  // ícone do app: logo branco sobre o laranja da marca
  const logo = await sharp("public/brand/logo-white.png").resize({ width: 380 }).toBuffer();
  const icon = sharp({ create: { width: 512, height: 512, channels: 4, background: "#f26b1d" } }).composite([{ input: logo, gravity: "center" }]);
  await mkdir("src/app", { recursive: true });
  const iconBuf = await icon.png().toBuffer();
  await sharp(iconBuf).toFile("src/app/icon.png");
  await sharp(iconBuf).resize(180).png().toFile("src/app/apple-icon.png");
  await sharp(src("kids.jpg")).extract({ left: 0, top: 368, width: 1440, height: 756 }).resize(1200, 630).jpeg({ quality: 82 }).toFile("public/media/og.jpg");
}

/* ── Bola amarela e preta (Unsplash, alta resolução) com o logo Aloha
      impresso nos gomos pretos — escala/achatamento/rotação de cada gomo
      seguem a curvatura da esfera ── */
{
  const cx = 1302, cy = 1914, r = 712, size = 1400;
  const base = await sharp("referencias/unsplash/ball.jpg")
    .extract({ left: cx - r, top: cy - r, width: r * 2, height: r * 2 })
    .resize(size, size, { kernel: "lanczos3" })
    .modulate({ saturation: 1.06 })
    .sharpen({ sigma: 0.6 })
    .toBuffer();

  // centro (x,y), largura do logo, achatamento (sx, sy) e rotação de cada gomo preto
  const PANELS = [
    { x: 975, y: 650, w: 300, sx: 1, sy: 0.96, rot: -6 }, // centro-direita, de frente
    { x: 248, y: 618, w: 250, sx: 0.72, sy: 1, rot: 4 }, // esquerda, na curvatura
    { x: 705, y: 92, w: 280, sx: 1, sy: 0.5, rot: 2 }, // topo
    { x: 592, y: 1262, w: 260, sx: 1, sy: 0.62, rot: -2 }, // base
  ];
  const logo = sharp("public/brand/logo-white.png");
  const meta = await logo.metadata();
  const prints = [];
  for (const p of PANELS) {
    const w = Math.round(p.w * p.sx);
    const h = Math.round(((p.w * meta.height) / meta.width) * p.sy);
    const buf = await sharp("public/brand/logo-white.png")
      .resize(w, h, { fit: "fill" })
      .rotate(p.rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .blur(0.5) // tinta impressa, não adesivo
      .png()
      .toBuffer();
    const m = await sharp(buf).metadata();
    // branco, levemente translúcido para pegar a textura do couro
    const tinted = await sharp({ create: { width: m.width, height: m.height, channels: 4, background: { r: 250, g: 248, b: 244, alpha: 0.92 } } })
      .composite([{ input: buf, blend: "dest-in" }])
      .png()
      .toBuffer();
    prints.push({ input: tinted, left: Math.round(p.x - m.width / 2), top: Math.round(p.y - m.height / 2) });
  }
  // gomos amarelos → laranja da marca (só o matiz muda: luz, sombra e textura ficam)
  const { data: rgb, info: bi } = await sharp(base).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const TARGET_H = 22 / 360; // laranja Aloha (#F26B1D ≈ 22°)
  for (let i = 0; i < rgb.length; i += 3) {
    const r = rgb[i] / 255, g = rgb[i + 1] / 255, b = rgb[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (max < 0.18 || d / max < 0.07) continue; // preto, branco e cinzas ficam (reflexos amarelados entram)
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    if (h < 30 || h > 85) continue; // só amarelos
    // reflexos (pouca cor) ganham um pouco mais de laranja para não ficarem manchados
    const s0 = d / max;
    const v = max * 0.97, sat = Math.min(1, s0 < 0.45 ? s0 * 1.6 + 0.05 : s0 * 1.08);
    // HSV → RGB com o novo matiz
    const hh = TARGET_H * 6, c = v * sat, x = c * (1 - Math.abs((hh % 2) - 1)), m = v - c;
    const [r1, g1, b1] = hh < 1 ? [c, x, 0] : [x, c, 0];
    rgb[i] = Math.round((r1 + m) * 255);
    rgb[i + 1] = Math.round((g1 + m) * 255);
    rgb[i + 2] = Math.round((b1 + m) * 255);
  }
  const orange = await sharp(rgb, { raw: { width: bi.width, height: bi.height, channels: 3 } }).png().toBuffer();
  const printed = await sharp(orange).composite(prints).toBuffer();

  const rr = size / 2 - 2;
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><defs><radialGradient id="g"><stop offset="${(rr - 5) / rr}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="${size / 2}" cy="${size / 2}" r="${rr}" fill="url(#g)"/></svg>`,
  );
  // iluminação de estúdio "gravada" na imagem (antes era CSS com mix-blend-mode,
  // caro de recompor a cada quadro enquanto a bola rola)
  const c = size / 2;
  const light = Buffer.from(
    `<svg width="${size}" height="${size}"><defs>
      <radialGradient id="hi" cx="32%" cy="24%" r="42%"><stop offset="0" stop-color="#fff" stop-opacity="0.38"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="sh" cx="36%" cy="30%" r="78%"><stop offset="0.55" stop-color="#140800" stop-opacity="0"/><stop offset="1" stop-color="#140800" stop-opacity="0.5"/></radialGradient>
    </defs><circle cx="${c}" cy="${c}" r="${c}" fill="url(#sh)"/><circle cx="${c}" cy="${c}" r="${c}" fill="url(#hi)"/></svg>`,
  );
  const lit = await sharp(printed).composite([{ input: light }]).toBuffer();
  const cut = await sharp(lit).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await sharp(cut)
    .resize(900, 900, { kernel: "lanczos3" }) // maior exibição ≈ 540 px: 900 basta e pesa menos
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(path.join(OUT, "ball-aloha-lit.webp"));
}

/* ── Vôlei: quadro de 00:14,7 do quadra2.mp4 (jogo noturno, bola no ar, mural
      iluminado) — sem a faixa do logo, com redução de ruído e nitidez ── */
{
  const { execFileSync } = await import("node:child_process");
  const { default: ffmpeg } = await import("@ffmpeg-installer/ffmpeg");
  const { mkdtempSync } = await import("node:fs");
  const os = await import("node:os");
  const frame = path.join(mkdtempSync(path.join(os.tmpdir(), "volei-")), "f.png");
  execFileSync(ffmpeg.path, ["-v", "error", "-y", "-ss", "14.7", "-i", "referencias/quadra2.mp4", "-frames:v", "1", "-vf", "hqdn3d=3:3:0:0", frame]);
  const box = { left: 0, top: 150, width: 1080, height: 1200 };
  await sharp(frame)
    .extract(box)
    .modulate({ brightness: 1.06, saturation: 1.18 })
    .linear(1.06, -6)
    .sharpen({ sigma: 1.1, m1: 0.8, m2: 2.2 })
    .webp({ quality: 88 })
    .toFile(path.join(OUT, "sport-volei-quadra.webp"));
  const tiny = await sharp(frame).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
  blur["sport-volei-quadra"] = `data:image/webp;base64,${tiny.toString("base64")}`;
}

/* foto da seção de boas-vindas (gerada por scripts/process-mural.mjs) */
{
  const f = path.join(OUT, "arena-aula.webp");
  const { existsSync } = await import("node:fs");
  if (existsSync(f)) {
    const tiny = await sharp(f).resize(24).webp({ quality: 40 }).toBuffer();
    blur["arena-aula"] = `data:image/webp;base64,${tiny.toString("base64")}`;
  }
}

/* ── Burger (referencias/Buguer.jpg 480×640): sem a faixa de contato, ampliado ── */
{
  const box = { left: 0, top: 0, width: 480, height: 515 };
  const f = "referencias/Buguer.jpg";
  await sharp(f)
    .extract(box)
    .median(3)
    .resize({ width: 1000, kernel: "lanczos3" })
    .modulate({ saturation: 1.1, brightness: 1.02 })
    .sharpen({ sigma: 1.3, m1: 0.8, m2: 2.4 })
    .webp({ quality: 88 })
    .toFile(path.join(OUT, "burger.webp"));
  const tiny = await sharp(f).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
  blur["burger"] = `data:image/webp;base64,${tiny.toString("base64")}`;
}

/* placeholder da foto de vôlei composta (gerada por scripts/process-volei.mjs) */
{
  const f = path.join(OUT, "sport-volei-aloha.webp");
  const { existsSync } = await import("node:fs");
  if (existsSync(f)) {
    const tiny = await sharp(f).resize(24).webp({ quality: 40 }).toBuffer();
    blur["sport-volei-aloha"] = `data:image/webp;base64,${tiny.toString("base64")}`;
  }
}

await import("node:fs/promises").then((fs) =>
  fs.writeFile(
    "src/data/blur.ts",
    `/* gerado por scripts/process-media.mjs — não editar */\nexport const BLUR: Record<string, string> = ${JSON.stringify(blur, null, 2)};\n`,
  ),
);
console.log("ok —", Object.keys(blur).length, "fotos + bola + logo");
