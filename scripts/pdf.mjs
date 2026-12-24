// Prints the setup guide as an A4 PDF from the same content as the web page, so the two never disagree:
//   node scripts/pdf.mjs     -> public/downloads/saudi-company-setup-guide.pdf, and its page count and size in lib/downloads.ts
// Run it after changing the guide in content/guides.ts.
import { createRequire, registerHooks } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright

const root = fileURLToPath(new URL("..", import.meta.url));
// The content files import each other without extensions, as Next.js allows.
registerHooks({
  resolve: (spec, ctx, next) => next(/^\.{1,2}\//.test(spec) && !/\.\w+$/.test(spec) ? `${spec}.ts` : spec, ctx),
});
const { guides } = await import(path.join(root, "content/guides.ts"));
const { business } = await import(path.join(root, "content/site.ts"));
const { intake, activation } = await import(path.join(root, "content/services.ts"));
// The overview first, then a chapter for each part of it that needs one.
const [guide, ...chapters] = [
  "company-setup-saudi-arabia",
  "foreign-ownership-saudi-arabia",
  "llc-vs-branch-saudi-arabia",
  "document-attestation-saudi-arabia",
  "misa-investment-registration",
  "commercial-registration-saudi-arabia",
  "saudi-government-portals",
].map((slug) => guides.find((g) => g.slug === slug));

const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** [label](href) becomes a link: to a chapter where the PDF has it, otherwise to the page's full address. */
const target = (href) => {
  const chapter = [guide, ...chapters].find((g) => href.split("#")[0] === `/guides/${g.slug}`);
  return chapter ? `#${chapter.slug}` : href.startsWith("/") ? business.url + href : href;
};
const inline = (x) =>
  esc(x).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${target(href)}">${label}</a>`);
const oldest = [guide, ...chapters].map((g) => g.reviewed).sort()[0];
const date = new Date(oldest + "T00:00:00Z").toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// The cover picture at print size, so the file stays small enough for a phone.
const cover = (
  await sharp(path.join(root, "assets/photos/jeddah-coast.jpg"))
    .resize({ width: 1240 })
    .jpeg({ quality: 74, mozjpeg: true })
    .toBuffer()
).toString("base64");

const block = (b) => {
  switch (b.type) {
    case "p":
      return `<p>${inline(b.text)}</p>`;
    case "h3":
      return `<h3>${esc(b.text)}</h3>`;
    case "list":
      return `<${b.ordered ? "ol" : "ul"} class="dots">${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${b.ordered ? "ol" : "ul"}>`;
    case "steps":
      return `<ol class="steps">${b.items.map((i) => `<li><div><h3>${esc(i.title)}</h3><p>${inline(i.detail)}</p></div></li>`).join("")}</ol>`;
    case "table":
      return `<table><caption>${esc(b.caption)}</caption><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
        .map((r) => `<tr>${r.map((c, i) => (i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`)).join("")}</tr>`)
        .join("")}</tbody></table>`;
    case "note":
      return `<div class="note"><h3>${esc(b.title)}</h3><p>${inline(b.text)}</p></div>`;
    case "checklist":
      return boxes(b.items.map((i) => i.text));
  }
};
const boxes = (items) => `<ul class="boxes">${items.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;

const mark = (file) => fs.readFileSync(path.join(root, file), "utf8").replace("<svg ", '<svg class="mk" ');
const wa = `https://wa.me/${business.whatsappNumber}`;

const body = (g) =>
  g.sections
    .map(
      (x) =>
        `<section class="sec" id="${g.slug}-${x.id}"><h2>${x.step ? `<b>${x.step}</b>` : ""}<span>${esc(x.title)}</span></h2>${x.blocks
          .filter((b) => !b.text?.startsWith("More detail:"))
          .map(block)
          .join("")}</section>`,
    )
    .join("");
const sources = [...new Map([guide, ...chapters].flatMap((g) => g.sources).map((x) => [x.url, x])).values()];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(guide.title)} | ${business.name}</title><style>
@font-face{font-family:"Readex Pro";src:url(${data("public/fonts/readex-pro-latin.woff2", "font/woff2")}) format("woff2");font-weight:160 700}
@page{size:A4;margin:22mm 20mm 24mm;@bottom-left{content:"${business.name}, ${business.url.replace("https://", "")}";font:370 8pt "Readex Pro";color:#5b618b}@bottom-right{content:counter(page);font:370 8pt "Readex Pro";color:#5b618b}}
@page cover{margin:0;@bottom-left{content:none}@bottom-right{content:none}}
*{margin:0;box-sizing:border-box}
body{font:370 10.1pt/1.54 "Readex Pro";color:#171a42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
a{color:#1351bd;text-decoration-thickness:.5pt;text-underline-offset:2pt}
h1,h2,h3{font-weight:600;letter-spacing:-.02em;line-height:1.2;text-wrap:balance;break-after:avoid}
h2{font-size:20pt}h3{font-size:11.6pt;letter-spacing:-.01em;line-height:1.35}
p{text-wrap:pretty;orphans:3;widows:3}
ul,ol{padding:0;list-style:none}
.cover{page:cover;height:297mm;display:flex;flex-direction:column;background:#00123c;color:#fff;break-after:page}
.cover__pic{height:142mm;background:url(data:image/jpeg;base64,${cover}) 74% 50%/cover}
.cover__in{flex:1;display:flex;flex-direction:column;padding:17mm 20mm 16mm}
.brand{display:flex;align-items:center;gap:3.4mm;font-size:14pt;font-weight:600;letter-spacing:-.02em}
.mk{width:11mm;height:auto}
.cover h1{margin-top:13mm;font-size:33pt;line-height:1.1;letter-spacing:-.03em;max-width:150mm}
.cover p{margin-top:7mm;font-size:12pt;line-height:1.5;color:#c0cbee;max-width:140mm}
.cover .foot{margin-top:auto;font-size:9.4pt}
.first{break-after:page}
.first h2{margin-bottom:7mm}
.short li{position:relative;padding:3.4mm 0 3.4mm 9mm;border-top:.5pt solid #b9c3de}
.short li:last-child{border-bottom:.5pt solid #b9c3de}
.short li::before{content:"";position:absolute;left:1mm;top:5.5mm;width:2.4mm;height:2.4mm;border-radius:.5mm;background:#1351bd;transform:rotate(45deg)}
.toc{margin-top:14mm}
.toc li{border-top:.5pt solid #b9c3de;break-inside:avoid}
.toc li:last-child{border-bottom:.5pt solid #b9c3de}
.toc h2{margin-bottom:5mm}
.toc a{display:block;padding:2.5mm 0;color:#171a42;text-decoration:none;font-weight:500}
.chapter{break-before:page}
/* A few lines would otherwise take a page of their own. */
#document-attestation-saudi-arabia{zoom:.94}
.chapter__top{padding:9mm;border-radius:4mm;background:#00123c;color:#fff;break-inside:avoid}
.chapter__top h2{font-size:23pt;line-height:1.14}
.chapter__top p{margin-top:4mm;font-size:11.4pt;line-height:1.55;color:#c0cbee}
.chapter .sec h2{font-size:15.5pt}
.sec{padding-top:9mm}
.sec h2{display:flex;gap:4mm;margin-bottom:5mm}
.sec h2 b{display:grid;place-items:center;flex:none;width:9.6mm;height:9.6mm;border-radius:1.6mm;background:#1351bd;color:#fff;font-size:12.5pt;font-weight:600;letter-spacing:0}
.sec>*+*{margin-top:3.4mm}
.sec>h3{margin-top:6.4mm}
.dots li,.steps li{break-inside:avoid}
.dots li{position:relative;padding-left:6.4mm}
.dots li+li{margin-top:1.8mm}
.dots li::before{content:"";position:absolute;left:.8mm;top:2.05mm;width:1.9mm;height:1.9mm;border-radius:.4mm;background:#1351bd;transform:rotate(45deg)}
.steps{counter-reset:s}
.steps li{counter-increment:s;display:flex;gap:5mm;padding:3.4mm 0;border-top:.5pt solid #b9c3de}
.steps li:last-child{border-bottom:.5pt solid #b9c3de}
.steps li::before{content:counter(s);font-size:12pt;font-weight:600;color:#1351bd;min-width:4mm;line-height:1.35}
.steps p{margin-top:.8mm;color:#454b78}
table{width:100%;border-collapse:collapse;font-size:9.4pt;line-height:1.5}
caption{text-align:left;padding-bottom:2.4mm;color:#454b78}
thead{display:table-header-group}
thead th{background:#00123c;color:#fff;font-weight:550}
th,td{padding:2.5mm 3mm;text-align:left;vertical-align:top;font-weight:inherit;border-bottom:.5pt solid #dde2f0}
tbody th{font-weight:550}
tr{break-inside:avoid}
.note{padding:4.6mm 5.4mm;border-radius:2.4mm;background:#dbe7fa;break-inside:avoid}
.note p{margin-top:1mm}
.boxes li{position:relative;padding:2.9mm 0 2.9mm 9.6mm;border-top:.5pt solid #b9c3de;break-inside:avoid;line-height:1.45}
.boxes li:first-child,.boxes li:nth-last-child(2){break-after:avoid}
.boxes li:last-child{border-bottom:.5pt solid #b9c3de}
.boxes li::before{content:"";position:absolute;left:0;top:3.4mm;width:4.4mm;height:4.4mm;border:1pt solid #5b618b;border-radius:.9mm}
.sheet{break-before:page}
.sheet h2{margin-bottom:3mm}
.sheet h3{margin:8mm 0 3mm}
.end{break-inside:avoid;margin-top:12mm;padding:9mm;border-radius:4mm;background:#f1e6d2}
.end h2{font-size:17pt}
.end p{margin-top:3mm}
.end strong{font-weight:600}
.src{break-before:page}
.src h2{margin-bottom:4mm}
.src ol{columns:2;column-gap:9mm;margin-top:5mm;font-size:7.7pt;line-height:1.45;counter-reset:r}
.src li{break-inside:avoid;padding-bottom:1.8mm}
.src li span{color:#454b78}
</style></head><body>
<section class="cover"><div class="cover__pic"></div><div class="cover__in"><div class="brand">${mark("public/mark-light.svg")}${business.name}</div>
<h1>${esc(guide.title)}</h1><p>${inline(guide.answer)}</p><p class="foot">Checked against official sources on ${date}</p></div></section>
<section class="first"><h2>In short</h2><ul class="short">${guide.keyPoints.map((k) => `<li>${inline(k)}</li>`).join("")}</ul>
<div class="toc"><h2>What’s inside</h2><ol><li><a href="#${guide.slug}">The setup, step by step</a></li>${chapters.map((c) => `<li><a href="#${c.slug}">${esc(c.title)}</a></li>`).join("")}<li><a href="#checklist">Your checklist, to print</a></li></ol></div></section>
<div id="${guide.slug}">${body(guide)}</div>
${chapters.map((c) => `<section class="chapter" id="${c.slug}"><div class="chapter__top"><h2>${esc(c.title)}</h2><p>${inline(c.answer)}</p></div>${body(c)}</section>`).join("\n")}
<section class="sheet" id="checklist"><h2>Your checklist</h2><p>Print this page and tick things off as you go.</p>
<h3>Before the first call</h3>${boxes(intake)}
<h3>After your commercial registration</h3>${boxes(activation.checklist)}
<div class="end"><h2>Questions about your case?</h2><p>Message us on WhatsApp at <a href="${wa}"><strong>${business.phoneDisplay}</strong></a> or write to <a href="mailto:${business.email}"><strong>${business.email}</strong></a>. We reply in English, Arabic or Urdu.</p></div></section>
<section class="src"><h2>Sources</h2><p>${esc(business.disclaimer)} ${business.name} is an independent firm, not affiliated with any government authority. The up-to-date version of this guide is at <a href="${business.url}/guides/${guide.slug}">${business.url.replace("https://", "")}/guides/${guide.slug}</a>.</p>
<ol>${sources.map((x) => `<li><a href="${x.url}">${esc(x.title)}</a><br><span>${esc(x.publisher)}</span></li>`).join("")}</ol></section>
</body></html>`;

const out = path.join(root, "public/downloads/saudi-company-setup-guide.pdf");
fs.mkdirSync(path.dirname(out), { recursive: true });
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
await p.pdf({
  path: out,
  preferCSSPageSize: true,
  printBackground: true,
  tagged: true,
  outline: true,
});
await b.close();

const raw = fs.readFileSync(out).toString("latin1");
const pages = (raw.match(/\/Type\s*\/Page[^s]/g) ?? []).length;
const mb = fs.statSync(out).size / 1048576;
const size = mb < 1 ? `${Math.round((mb * 1024) / 10) * 10} KB` : `${mb.toFixed(1)} MB`;
const lib = path.join(root, "lib/downloads.ts");
fs.writeFileSync(
  lib,
  fs
    .readFileSync(lib, "utf8")
    .replace(/pages: \d+/, `pages: ${pages}`)
    .replace(/size: "[^"]*"/, `size: "${size}"`),
);
console.log(path.relative(root, out), pages, "pages", size);
