/**
 * Hero: a órbita de drone ensolarada de referencias/quadra2.mp4 tratada para parecer uma
 * filmagem de drone em alta resolução.
 *
 *   npm run drone
 *
 * 1. estabilização em 2 passes (vidstab) — deslize de gimbal
 * 2. câmera lenta com interpolação de movimento (minterpolate) — sem "travadas"
 * 3. redução de ruído (hqdn3d) + nitidez (unsharp) — limpa a compressão do Instagram
 * 4. color grading quente de fim de tarde + vinheta
 * 5. loop vai-e-volta (sem corte na emenda)
 * Saídas: hero-drone-m.mp4 (1080×1920, celular) e hero-drone.mp4 (1920×1200, desktop).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import ffmpeg from "@ffmpeg-installer/ffmpeg";

const SRC = "referencias/quadra2.mp4";
const OUT = "public/media/video";
const SS = 65.1; // órbita sobre as quadras, sol e céu azul (sem textos)
const T = 3.3; // duração do trecho original
const SLOW = 1.6; // câmera lenta
const tmp = mkdtempSync(path.join(os.tmpdir(), "drone-"));
const trf = path.join(tmp, "transforms.trf");
const run = (args) => execFileSync(ffmpeg.path, ["-v", "error", "-y", ...args], { stdio: "inherit" });

// passe 1: análise do movimento
run(["-ss", String(SS), "-t", String(T), "-i", SRC, "-vf", `vidstabdetect=shakiness=5:accuracy=15:result=${trf}`, "-f", "null", "-"]);

const grade = [
  "hqdn3d=1:1:3:3",
  // dia de sol: só um toque quente, mais contraste e uma vinheta suave
  "eq=contrast=1.07:saturation=1.14:gamma=0.98",
  "colorbalance=rm=0.03:bm=-0.03:rh=0.02:bh=-0.03",
  "vignette=angle=PI/5",
].join(",");

const stab = `vidstabtransform=input=${trf}:smoothing=40:zoom=4:optzoom=0:interpol=bicubic`;
// câmera lenta com quadros intermediários interpolados (depois de reduzir: mais rápido)
const slow = `setpts=${SLOW}*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1`;

const encode = (vf, out, crf) => {
  run([
    "-ss", String(SS), "-t", String(T), "-i", SRC, "-an",
    "-filter_complex", `[0:v]${vf},split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]`,
    "-map", "[v]", "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-profile:v", "high",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(OUT, out),
  ]);
};

// celular: vertical inteiro
console.log("→ hero-drone-m (1080×1920)");
encode(`${stab},scale=810:1440:flags=lanczos,${slow},${grade},unsharp=5:5:0.6:5:5:0`, "hero-drone-m.mp4", 27);

// desktop: faixa horizontal centrada nas quadras, ampliada com lanczos + nitidez
console.log("→ hero-drone (1920×1200)");
encode(`${stab},crop=1080:675:0:880,${slow},${grade},scale=1920:1200:flags=lanczos,unsharp=7:7:0.8:5:5:0`, "hero-drone.mp4", 27);

for (const n of ["hero-drone", "hero-drone-m"]) {
  run(["-ss", "0.5", "-i", path.join(OUT, `${n}.mp4`), "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", path.join(OUT, `${n}.webp`)]);
}
console.log("ok");
