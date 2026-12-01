/**
 * Seção de boas-vindas: foto real em alta da arena, do quadro 17,35 s de
 * referencias/quadra2.mp4 (1080×1920) — mural "Aloha" ao sol, aula de funcional
 * e a areia onde a bola pousa. Recorte 4:5 sem a faixa do logo, com redução de
 * ruído, cor e nitidez de câmera profissional.
 *
 *   node scripts/process-mural.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import ffmpeg from "@ffmpeg-installer/ffmpeg";

const tmp = mkdtempSync(path.join(os.tmpdir(), "mural-"));
const frame = path.join(tmp, "f.png");
execFileSync(ffmpeg.path, ["-v", "error", "-y", "-ss", "17.35", "-i", "referencias/quadra2.mp4", "-frames:v", "1", "-vf", "hqdn3d=2.5:2.5:0:0", frame]);

const box = { left: 140, top: 50, width: 920, height: 1150 }; // 4:5
await sharp(frame)
  .extract(box)
  .resize({ width: 1200, kernel: "lanczos3" })
  .modulate({ saturation: 1.12, brightness: 1.02 })
  .linear(1.06, -5)
  .sharpen({ sigma: 1, m1: 0.6, m2: 2 })
  .webp({ quality: 88 })
  .toFile("public/media/arena-aula.webp");
const tiny = await sharp(frame).extract(box).resize(24).webp({ quality: 40 }).toBuffer();
console.log(`data:image/webp;base64,${tiny.toString("base64")}`);
