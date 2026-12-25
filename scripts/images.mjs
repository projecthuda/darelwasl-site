// Builds the responsive picture set: assets/photos/<name>.jpg and assets/art/<name>.jpg
// -> public/img/<name>-<width>.avif|webp. Run after adding or changing a master:
//   node scripts/images.mjs            (everything)
//   node scripts/images.mjs booklet    (one picture)
// Keep WIDTHS in step with lib/photos.ts.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 720, 960, 1280, 1920];
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

const only = process.argv.slice(2);
for (const dir of ["assets/photos", "assets/art"]) {
  const src = path.resolve(dir);
  for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".jpg"))) {
    const name = path.basename(file, ".jpg");
    if (only.length && !only.includes(name)) continue;
    const master = sharp(path.join(src, file));
    const { width } = await master.metadata();
    // The views from space are all fine detail: large files that look the same at a lower setting.
    const [avif, webp] = dir === "assets/photos" ? [46, 66] : [62, 82];
    await Promise.all(
      [...WIDTHS.filter((w) => w < width), width].map(async (w) => {
        const resized = master.clone().resize({ width: w });
        await resized
          .clone()
          .avif({ quality: avif - (w > 1300 ? 2 : 0), effort: 5 })
          .toFile(path.join(out, `${name}-${w}.avif`));
        await resized
          .clone()
          .webp({ quality: webp - (w > 1300 ? 2 : 0) })
          .toFile(path.join(out, `${name}-${w}.webp`));
      }),
    );
    console.log(name);
  }
}
