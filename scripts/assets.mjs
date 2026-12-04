// Image pipeline: raw downloads -> public/assets (no upscaling, WebP).
import sharp from "sharp";
import fs from "node:fs";
const raw = "source-assets/", out = "public/assets/props/";
fs.mkdirSync(out, { recursive: true });
const meta = [];
for (let i = 1; i <= 5; i++) {
  const img = sharp(`${raw}post${i}.jpg`);
  const m = await img.metadata();
  await img.webp({ quality: 82 }).toFile(`${out}villa-${i}.webp`);
  meta.push({ i, w: m.width, h: m.height });
}
await sharp(`${raw}profile.jpg`).resize(512, 512, { kernel: "lanczos3" }).png().toFile("src/app/icon.png");
await sharp(`${raw}profile.jpg`).webp({ quality: 90 }).toFile("public/assets/brand/profile.webp");
fs.copyFileSync(`${raw}logo.jpg`, "public/assets/brand/logo-gold.jpg");
console.log(JSON.stringify(meta));
