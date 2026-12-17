// Builds the responsive photo set: assets/photos/<name>.jpg (2560px masters)
// -> public/img/<name>-<width>.avif|webp. Run after adding or changing a master:
//   node scripts/images.mjs            (all photos)
//   node scripts/images.mjs kafd-metro (one photo)
// Keep WIDTHS in step with lib/photos.ts.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 960, 1280, 1920, 2560];
const src = path.resolve("assets/photos");
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

const only = process.argv[2];
for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".jpg") && (!only || f === `${only}.jpg`))) {
  const name = path.basename(file, ".jpg");
  const master = sharp(path.join(src, file));
  const { width } = await master.metadata();
  for (const w of WIDTHS.filter((w) => w <= width)) {
    const resized = master.clone().resize({ width: w });
    await resized.clone().avif({ quality: 50, effort: 4 }).toFile(path.join(out, `${name}-${w}.avif`));
    await resized.clone().webp({ quality: 72 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
  console.log(name);
}
