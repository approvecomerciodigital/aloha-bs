/**
 * Vídeos originais da Aloha (referencias/*.mp4) → versões web.
 *
 *   npm run videos
 *
 * Cada entrada define o trecho usado e o recorte que remove textos/logos
 * aplicados na edição do Instagram. Gera public/media/video/<nome>.mp4
 * (H.264, sem áudio) + poster .webp e atualiza src/data/videos.ts.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import ffmpeg from "@ffmpeg-installer/ffmpeg";

const OUT = "public/media/video";
mkdirSync(OUT, { recursive: true });

/* crop = [largura, altura, x, y] no vídeo original (720×1280) */
const CLIPS = [
  // jogo noturno; corta a faixa do logo embaixo e o drone do final
  { name: "futevolei", src: "referencias/futvolei.mp4", ss: 0, t: 3, crop: [720, 1000, 0, 0] },
  // corta a legenda "POV…" do topo
  { name: "beachtennis", src: "referencias/beach tenis.mp4", ss: 0, t: 3, crop: [720, 930, 0, 350] },
  { name: "chopp", src: "referencias/chopp.mp4", ss: 0, t: 3, poster: 0.4 },
  // pula o letreiro "Vários drinks" e corta o logo de baixo
  { name: "drinks", src: "referencias/drinks.mp4", ss: 3.4, t: 9, crop: [720, 1000, 0, 0] },
  // (vôlei: aguardando um vídeo de vôlei — o trecho noturno do quadra2 é futevôlei)
  // quadra2.mp4: abdominais e step na frente do mural — câmera lenta interpolada
  { name: "funcional", src: "referencias/quadra2.mp4", ss: 17.4, t: 0.9, crop: [1080, 1400, 0, 170], slow: 1.6, interp: true, pingpong: true },
  // quadra.mp4 00:11–00:16: entrada sob a placa "SEJAM BEM-VINDOS" (seção de boas-vindas); corta a faixa do logo
  { name: "boas-vindas", src: "referencias/quadra.mp4", ss: 11, t: 5, crop: [1080, 1350, 0, 0], width: 900, crf: 24, poster: 2.6 },
  // porções: 00:12–00:13 de cada vídeo, enquadrado no prato (sem rosto e sem a faixa do logo)
  { name: "tabua", src: "referencias/tabuamineira.mp4", ss: 12, t: 1, crop: [960, 720, 80, 830], pingpong: true, poster: 0.5 },
  { name: "picanha", src: "referencias/picanha.mp4", ss: 12, t: 1, crop: [976, 732, 52, 828], pingpong: true, poster: 0.5 },
  // arte pronta do almoço (preços e textos fazem parte do vídeo)
  { name: "almoco", src: "referencias/almoço.mp4", ss: 0, t: 42, crf: 26, poster: 1.2 },
];

for (const c of CLIPS) {
  if (!existsSync(c.src)) continue;
  const out = path.join(OUT, `${c.name}.mp4`);
  const vf = [
    c.crop && `crop=${c.crop.join(":")}`,
    `scale='min(${c.width ?? 720},iw)':-2`,
    c.slow && `setpts=${c.slow}*PTS`,
    // câmera lenta suave: cria quadros intermediários em vez de repetir
    c.interp ? "minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1" : "fps=30",
  ].filter(Boolean).join(",");
  console.log(`→ ${c.name}`);
  // loop vai-e-volta: a ação vai e volta sem salto na emenda
  const filter = c.pingpong ? ["-filter_complex", `[0:v]${vf},split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]`, "-map", "[v]"] : ["-vf", vf];
  execFileSync(ffmpeg.path, ["-v", "error", "-y", "-ss", String(c.ss), "-t", String(c.t), "-i", c.src, "-an", ...filter,
    "-c:v", "libx264", "-preset", "slow", "-crf", String(c.crf ?? 23), "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  execFileSync(ffmpeg.path, ["-v", "error", "-y", "-ss", String(c.poster ?? 0.4), "-i", out, "-frames:v", "1", "-c:v", "libwebp", "-quality", "78",
    path.join(OUT, `${c.name}.webp`)]);
}

const NAMES = ["boas-vindas", "futevolei", "beachtennis", "volei", "funcional", "chopp", "drinks", "almoco", "tabua", "picanha"];
const available = NAMES.filter((n) => existsSync(path.join(OUT, `${n}.mp4`)));
writeFileSync(
  "src/data/videos.ts",
  `/* gerado por scripts/process-videos.mjs — não editar */\nexport const VIDEOS = new Set<string>(${JSON.stringify(available)});\n`,
);
console.log("vídeos disponíveis:", available.join(", "));
