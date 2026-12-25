// Prints the booklet in assets/booklet (words in pages.mjs, layout in booklet.css) as a PDF for phones:
//   node scripts/pdf.mjs   -> public/downloads/<file in lib/downloads.ts>, and its page count and size in that file
// and assets/art/booklet.jpg, the picture of it on the site (then run: node scripts/images.mjs booklet).
// It stops if a page runs over or a line of text leaves its page, so a longer sentence cannot slip through.
import { createRequire, registerHooks } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { pages, TITLE } from "../assets/booklet/pages.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright

const root = fileURLToPath(new URL("..", import.meta.url));
// The content files import each other without extensions, as Next.js allows.
registerHooks({
  resolve: (spec, ctx, next) => next(/^\.{1,2}\//.test(spec) && !/\.\w+$/.test(spec) ? `${spec}.ts` : spec, ctx),
});
const { business } = await import(path.join(root, "content/site.ts"));
const s = await import(path.join(root, "content/guide-sources.ts"));
const { guidePdf } = await import(path.join(root, "lib/downloads.ts"));

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const face = (file, range) =>
  `@font-face{font-family:"Readex Pro";src:url(../../public/fonts/readex-pro-${file}.woff2) format("woff2");font-weight:160 700;unicode-range:${range}}`;
const list = [
  s.misaGuide,
  s.investmentLaw,
  s.investmentRegs,
  s.companiesLaw,
  s.crLaw,
  s.socialInsuranceLaw,
  s.chambersLaw,
  s.mcConfirmation,
  s.mcConcealment,
  s.hcchStatus,
  s.indiaApostille,
  s.samaAccounts,
  s.samaRemote,
  s.samaOwners,
  s.splAddress,
  s.zatcaIncomeTax,
  s.withholdingGuide,
  s.zatcaIndia,
  s.vatRegs,
  s.municipalOffices,
  s.municipalTable,
  s.hrsdContracts,
  s.hrsdWages,
  s.gosiRegs,
  s.kpmgVisaCaps,
];
const short = {
  "Bureau of Experts at the Council of Ministers, published by MISA": "Council of Ministers",
  "Ministry of Investment (MISA)": "Ministry of Investment",
  "Hague Conference on Private International Law (HCCH)": "Hague Conference",
  "Saudi Central Bank (SAMA)": "Saudi Central Bank",
  "Saudi Post (SPL)": "Saudi Post",
  "Zakat, Tax and Customs Authority (ZATCA)": "Tax authority (ZATCA)",
  "Umm Al-Qura, the official gazette": "Official gazette",
  "Embassy of India, Bucharest": "Embassy of India",
  "Ministry of Human Resources and Social Development": "Ministry of Human Resources",
  "Ministry of Municipalities and Housing": "Ministry of Municipalities",
};
// Every link on the page has to lead somewhere.
if (list.some((x) => !x?.url)) throw new Error("A source in the list no longer exists in content/guide-sources.ts");
const groups = Object.entries(Object.groupBy(list, (x) => short[x.publisher] ?? x.publisher));

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${TITLE} | ${business.name}</title><style>
${face("latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212")}${face("arabic", "U+0600-06FF,U+FB50-FDFF,U+FE70-FEFC")}
${read("assets/booklet/booklet.css")}</style></head><body>${pages({
  mark: read("public/mark.svg").replace("<svg ", '<svg class="mk" '),
  business,
  groups,
})}</body></html>`;

const temp = path.join(root, "assets/booklet/.print.html");
fs.writeFileSync(temp, html);
const b = await chromium.launch();
const p = await b.newPage();
// Photographs go in at print size (?w=), so the file stays small enough to send on WhatsApp.
await p.route("**/*.jpg?w=*", async (route) => {
  const url = new URL(route.request().url());
  const body = await sharp(fileURLToPath(url.origin === "null" ? `file://${url.pathname}` : url.href.split("?")[0]))
    .resize({ width: Number(url.searchParams.get("w")), withoutEnlargement: true })
    .jpeg({ quality: 68, mozjpeg: true })
    .toBuffer();
  await route.fulfill({ body, contentType: "image/jpeg" });
});
await p.goto(pathToFileURL(temp).href, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
// The PDF's bookmarks are read from the printed headings, which lose the space where a line wraps ("Opening
// acompany"). So every wrapped heading gets its line breaks written out, each with a space that stays.
await p.evaluate(() => {
  const top = (node, i) => {
    const r = document.createRange();
    r.setStart(node, i);
    r.setEnd(node, i + 1);
    return r.getBoundingClientRect().top;
  };
  for (const h of document.querySelectorAll("h1,h2,h3"))
    for (const node of [...h.childNodes].filter((x) => x.nodeType === 3)) {
      const text = node.data;
      const cuts = [...text.matchAll(/(?<=\S)\s(?=\S)/g)]
        .map((m) => m.index)
        .filter((i) => top(node, i + 1) > top(node, i - 1) + 4);
      if (!cuts.length) continue;
      const lines = [...cuts, text.length].map((end, i) => text.slice(i ? cuts[i - 1] + 1 : 0, end));
      node.replaceWith(
        ...lines
          .flatMap((l, i) => (i ? [document.createElement("br"), l] : [l]))
          .map((l, i, all) => (typeof l === "string" && i < all.length - 1 ? `${l}\u00a0` : l)),
      );
      h.style.textWrap = "nowrap";
    }
});

const over = await p.evaluate(() => {
  const out = [];
  document.querySelectorAll(".pg").forEach((pg, i) => {
    const box = pg.getBoundingClientRect();
    const foot = pg.querySelector("footer")?.getBoundingClientRect().top ?? box.bottom;
    for (const el of pg.querySelectorAll("h1,h2,h3,p,li,dt,dd,td,th,b,span,svg,.lg,.sheet,.bubble")) {
      if (el.closest("footer")) continue;
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      // Text wider than its own box: a word that cannot wrap.
      if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== "inline")
        out.push(`page ${i + 1}: ${el.tagName} "${el.textContent.trim().slice(0, 40)}" is too wide`);
      if (r.bottom > foot - 6 || r.right > box.right - 20 || r.left < box.left - 1)
        out.push(
          `page ${i + 1}: ${el.tagName} "${el.textContent.trim().slice(0, 40)}" by ${Math.round(r.bottom - foot + 6)}px`,
        );
    }
  });
  const broken = [...document.images].filter((i) => !i.naturalWidth).map((i) => `picture missing: ${i.src}`);
  return [...out, ...broken];
});

const out = path.join(root, "public", guidePdf.file);
if (!over.length || process.argv.includes("--draft")) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
}
// Its picture on the site: three of its own pages, side by side.
const shown = await b.newPage({ viewport: { width: 1800, height: 1160 } });
const big = await b.newPage({ viewport: { width: 400, height: 720 }, deviceScaleFactor: 2 });
await big.goto(pathToFileURL(temp).href, { waitUntil: "load" });
await big.evaluate(() => document.fonts.ready);
const shots = [];
for (const id of ["contents", "cover", "pumps"])
  shots.push((await big.locator(`#${id}`).screenshot({ type: "png" })).toString("base64"));
await shown.setContent(`<style>*{margin:0}body{width:1800px;height:1160px;background:#a9c8f8;overflow:hidden;position:relative}
img{position:absolute}</style>
${shots
  .map(
    (x, i) =>
      `<img src="data:image/png;base64,${x}" style="width:540px;left:${45 + i * 585}px;top:94px;clip-path:inset(1px)">`,
  )
  .join("")}`);
await shown.waitForFunction(() => [...document.images].every((i) => i.complete));
await shown.screenshot({ path: path.join(root, "assets/art/booklet.jpg"), type: "jpeg", quality: 92 });
await b.close();
fs.rmSync(temp);
if (over.length) {
  console.error(over.join("\n"));
  process.exitCode = 1;
}

const raw = fs.readFileSync(out).toString("latin1");
const count = (raw.match(/\/Type\s*\/Page[^s]/g) ?? []).length;
const mb = fs.statSync(out).size / 1048576;
const size = mb < 1 ? `${Math.round((mb * 1024) / 10) * 10} KB` : `${mb.toFixed(1)} MB`;
const lib = path.join(root, "lib/downloads.ts");
fs.writeFileSync(
  lib,
  read("lib/downloads.ts")
    .replace(/pages: \d+/, `pages: ${count}`)
    .replace(/size: "[^"]*"/, `size: "${size}"`),
);
console.log(path.relative(root, out), count, "pages", size);
