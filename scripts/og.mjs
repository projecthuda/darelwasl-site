// Renders public/og.jpg (1200x630, kept small for WhatsApp previews): the share card WhatsApp and social apps show.
// Same look as the home page: white paper, the first message with its blank, and the route drawn beneath.
// Run: node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url));
const font = read("../public/fonts/readex-pro-latin.woff2").toString("base64");
const mark = read("../public/mark.svg").toString("utf8").replace("<svg ", '<svg class="mk" ');

// The foreign investor route: interchanges are small outlined rings, its own stops are ticks.
const stops = ["ix", "ix", "stn", "stn", "ix", "ix", "ix", "ix"];

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<!doctype html><html><head><style>
@font-face{font-family:"Readex Pro";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:"Readex Pro";color:#1f2147;background:#fff}
.in{padding:56px 72px 0}
.top{display:flex;align-items:center;gap:16px;font-weight:650;font-size:30px;letter-spacing:-.015em}
.top svg.mk{width:50px;height:auto;flex:none}
.h{margin-top:40px;font-size:30px;font-weight:600;color:#44476d;letter-spacing:-.015em}
.msg{margin-top:14px;max-width:1040px;font-size:58px;line-height:1.25;font-weight:500;letter-spacing:-.025em}
.msg u{text-decoration-color:#0b6bcb;text-decoration-thickness:4px;text-underline-offset:9px}
.band{position:absolute;left:0;right:0;bottom:0;height:120px;background:#f2f3f8;border-top:1px solid #e3e4ee}
.rl{position:absolute;left:72px;right:72px;top:44px;display:flex;justify-content:space-between}
.rl::before{content:"";position:absolute;left:13px;right:13px;top:10px;height:6px;background:#0b6bcb}
.rl i{position:relative;width:26px;height:26px}
.rl i.stn::after{content:"";position:absolute;left:10px;top:10px;width:6px;height:20px;background:#0b6bcb}
.rl i.ix{border-radius:50%;border:4px solid #1f2147;background:#fff}
</style></head><body>
<div class="in">
  <div class="top">${mark}Dar El Wasl</div>
  <p class="h">Company setup in Saudi Arabia, with one adviser on WhatsApp.</p>
  <p class="msg">Hello, <u>I’m a foreign investor</u> and want to set up a business in Saudi Arabia.</p>
</div>
<div class="band"><div class="rl">${stops.map((k) => `<i class="${k}"></i>`).join("")}</div></div>
</body></html>`);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
await p.screenshot({ path: new URL("../public/og.jpg", import.meta.url).pathname, type: "jpeg", quality: 88 });
await b.close();
console.log("wrote public/og.jpg");
