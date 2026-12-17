// Renders public/og.jpg (1200x630, kept small for WhatsApp previews): the share card WhatsApp and social apps show.
// Same look as the home page: the first message in white on the navy field, its blank underlined in sky,
// over a night strip of what the firm does. No authority logos here: a card travels without the independence line.
// Run: node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url));
const font = read("../public/fonts/readex-pro-latin.woff2").toString("base64");
const mark = read("../public/mark-light.svg").toString("utf8").replace("<svg ", '<svg class="mk" ');

const services = ["Company setup", "PRO/GRO services", "Attestation and translation"];

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<!doctype html><html><head><style>
@font-face{font-family:"Readex Pro";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:"Readex Pro";color:#fff;background:#1f2147}
.in{padding:56px 72px 0}
.top{display:flex;align-items:center;gap:16px;font-weight:650;font-size:30px;letter-spacing:-.015em}
.top svg.mk{width:50px;height:auto;flex:none}
.h{margin-top:40px;font-size:30px;font-weight:600;color:#c3c6e2;letter-spacing:-.015em}
.msg{margin-top:14px;max-width:1040px;font-size:58px;line-height:1.25;font-weight:500;letter-spacing:-.025em}
.msg u{text-decoration-color:#9cc7ff;text-decoration-thickness:4px;text-underline-offset:9px}
.band{position:absolute;left:0;right:0;bottom:0;height:112px;padding:0 72px;background:#10122b;color:#fff;
  display:flex;align-items:center;justify-content:space-between;font-size:24px;font-weight:500}
.sv{display:flex}
.sv span+span{margin-left:22px;padding-left:22px;border-left:1px solid rgb(255 255 255 / .28)}
.loc{color:#c3c6e2}
</style></head><body>
<div class="in">
  <div class="top">${mark}Dar El Wasl</div>
  <p class="h">Company setup in Saudi Arabia, with one adviser on WhatsApp.</p>
  <p class="msg">Hello, <u>I’m a foreign investor</u> and want to set up a business in Saudi Arabia.</p>
</div>
<div class="band"><div class="sv">${services.map((x) => `<span>${x}</span>`).join("")}</div><div class="loc">Riyadh</div></div>
</body></html>`);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
await p.screenshot({ path: new URL("../public/og.jpg", import.meta.url).pathname, type: "jpeg", quality: 88 });
await b.close();
console.log("wrote public/og.jpg");
