// Hero film rendered from the photos in source-assets/hero/shot-N.jpg (playbook §7.2).
// Smooth slow push-ins / pull-backs, natural colour, crossfades, light vignette.
//
// Why each shot is rendered on its own: zoompan crops on whole pixels of its working image, so a
// small working image makes the motion shake. Every shot is upscaled to SS x the output size first
// (the crop then moves in fractions of an output pixel), rendered near-lossless, and the shots are
// crossfaded in a second, light pass.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const FF = process.env.FFMPEG || "ffmpeg";
const dir = "source-assets/hero";
const shots = fs.readdirSync(dir).filter((f) => f.startsWith("shot-") && f.endsWith(".jpg"))
  .sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5))).map((f) => path.join(dir, f));
const D = 4.6, X = 1.0, FPS = 30, SS = 3, ZOOM = 0.09; // seconds per shot, fade seconds, fps, supersample, zoom range
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mc-film-"));
const run = (args) => execFileSync(FF, ["-y", "-v", "error", ...args], { stdio: "inherit" });

function renderShot(src, i, W, H) {
  const frames = Math.round((D + X) * FPS);
  const out = path.join(tmp, `s${i}-${W}.mp4`);
  // even shots push in, odd shots pull back; easing keeps the start and the end of each move calm
  const t = `(on/${frames})`, ease = `(${t}*${t}*(3-2*${t}))`;
  const z = i % 2 === 0 ? `1+${ZOOM}*${ease}` : `${1 + ZOOM}-${ZOOM}*${ease}`;
  run(["-loop", "1", "-framerate", String(FPS), "-i", src, "-frames:v", String(frames),
    "-vf", `scale=${W * SS}:${H * SS}:force_original_aspect_ratio=increase:flags=bicubic,crop=${W * SS}:${H * SS},` +
      `zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=${FPS},` +
      `eq=contrast=1.04:saturation=1.06:brightness=-0.02,format=yuv420p`,
    "-an", "-c:v", "libx264", "-crf", "14", "-preset", "veryfast", out]);
  return out;
}

function render(W, H, out) {
  const parts = shots.map((s, i) => renderShot(s, i, W, H));
  const inputs = parts.flatMap((p) => ["-i", p]);
  let chain = "", last = "0:v";
  for (let i = 1; i < parts.length; i++) {
    chain += `[${last}][${i}:v]xfade=transition=fade:duration=${X}:offset=${(D * i).toFixed(2)}[x${i}];`;
    last = `x${i}`;
  }
  run([...inputs, "-filter_complex", chain + `[${last}]vignette=PI/6,fade=t=in:st=0:d=0.8[o]`, "-map", "[o]", "-an",
    "-c:v", "libx264", "-crf", "27", "-preset", "slow", "-movflags", "+faststart", "-r", String(FPS), out]);
}

fs.mkdirSync("public/assets/hero", { recursive: true });
render(1600, 900, "public/assets/hero/film-desktop.mp4");
render(640, 1138, "public/assets/hero/film-mobile.mp4");
run(["-ss", "1.2", "-i", "public/assets/hero/film-desktop.mp4", "-frames:v", "1", path.join(tmp, "poster.png")]);
await sharp(path.join(tmp, "poster.png")).webp({ quality: 70 }).toFile("public/assets/hero/poster.webp");
fs.rmSync(tmp, { recursive: true, force: true });
