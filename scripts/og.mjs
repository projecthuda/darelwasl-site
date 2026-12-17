// Renders public/og.jpg (1200x630, kept small for WhatsApp previews): the share card WhatsApp and social apps show.
// Same look as the home hero: Riyadh at night, a navy wash, the route lines along the foot.
// Run after `node scripts/images.mjs`: node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url));
const font = read("../public/fonts/readex-pro-latin.woff2").toString("base64");
const photo = read("../public/img/kafd-night-1280.webp").toString("base64");
const mark = read("../public/mark-light.svg").toString("utf8").replace("<svg ", '<svg class="mk" ');

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<!doctype html><html><head><style>
@font-face{font-family:R;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{position:relative;width:1200px;height:630px;overflow:hidden;font-family:R;color:#fff;background:#10122b}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 40%}
.wash{position:absolute;inset:0;background:linear-gradient(90deg,rgb(16 18 43/.95) 0%,rgb(16 18 43/.8) 45%,rgb(16 18 43/.3) 100%),linear-gradient(0deg,rgb(16 18 43/.7) 0%,transparent 40%)}
.in{position:relative;padding:64px 72px;display:flex;flex-direction:column;height:100%}
.top{display:flex;align-items:center;gap:18px}
.top svg.mk{width:58px;height:auto;flex:none}
.name{display:grid;gap:4px;font-weight:650;font-size:34px;letter-spacing:-.015em;line-height:1}
.name small{font-size:14px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#c3c6e2}
h1{margin-top:auto;margin-bottom:84px;max-width:820px;font-size:64px;line-height:1.03;letter-spacing:-.035em;font-weight:650}
h1 span{color:rgb(255 255 255/.6)}
.lines{position:absolute;left:0;right:0;bottom:0;display:grid;gap:4px}
.lines i{display:block;height:7px}
.ix{position:absolute;left:14%;bottom:-8px;width:30px;height:44px;border:4px solid #1f2147;border-radius:15px;background:#fff}
</style></head><body>
<img class="bg" src="data:image/webp;base64,${photo}" alt="">
<div class="wash"></div>
<div class="in">
  <div class="top">${mark}<div class="name">Dar El Wasl<small>Business setup · Saudi Arabia</small></div></div>
  <h1>Business setup in Saudi Arabia, <span>from first call to open for business.</span></h1>
</div>
<div class="lines"><i style="background:#0b6bcb"></i><i style="background:#d45f0c"></i><i style="background:#00875a"></i><b class="ix"></b></div>
</body></html>`);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
await p.screenshot({ path: new URL("../public/og.jpg", import.meta.url).pathname, type: "jpeg", quality: 86 });
await b.close();
console.log("wrote public/og.jpg");
