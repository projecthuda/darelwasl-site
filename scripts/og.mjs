// Renders public/og.png (1200x630) from the live network map.
// Run: node scripts/serve.mjs out 4321 & node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright
import fs from "node:fs";
const font = fs.readFileSync(new URL("../public/fonts/readex-pro-latin.woff2", import.meta.url)).toString("base64");
const mark = fs.readFileSync(new URL("../public/mark.svg", import.meta.url), "utf8").replace("<svg ", '<svg class="mk" ');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto("http://localhost:4321/", { waitUntil: "networkidle" });
const svg = await p.evaluate(() => {
  const s = document.querySelector(".netmap svg").cloneNode(true);
  s.querySelectorAll(".ln").forEach((l) => { l.classList.add("ln--on"); l.classList.remove("ln--draw"); });
  s.querySelectorAll(".stn").forEach((g) => g.classList.add("stn--on"));
  s.querySelector(".note")?.remove();
  return s.outerHTML;
});
await p.setContent(`<!doctype html><html><head><style>
@font-face{font-family:R;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:R;color:#1f2147;background:#fff;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:18px;font-weight:600;font-size:34px;letter-spacing:-.01em}
h1{font-size:58px;line-height:1.05;letter-spacing:-.03em;font-weight:600;max-width:1000px;margin-top:26px}
svg{width:100%;height:auto;display:block}.top svg.mk{width:60px;height:auto;flex:none}
.ln{fill:none;stroke-width:8;stroke-linecap:round;stroke-linejoin:round}
[data-line=blue]{stroke:#0b6bcb;--c:#0b6bcb}[data-line=orange]{stroke:#d45f0c;--c:#d45f0c}[data-line=green]{stroke:#00875a;--c:#00875a}
.stn circle{fill:#fff;stroke-width:4;stroke:var(--c)}.stn{stroke:none}
.ix rect{fill:#fff;stroke:#1f2147;stroke-width:3}
.lbl{font-family:R;font-size:15px;font-weight:500;fill:#1f2147;stroke:none}
.loop{fill:none;stroke:#7b3fa0;stroke-width:6;stroke-linejoin:round}.loop-stn circle{fill:#fff;stroke:#7b3fa0;stroke-width:4}.loop-lbl{font-family:R;font-size:14px;font-weight:600;fill:#7b3fa0}
</style></head><body><div><div class="top">${mark}Dar El Wasl</div><h1>Business setup in Saudi Arabia, from first call to open for business.</h1></div>${svg}</body></html>`);
await p.waitForTimeout(400);
await p.screenshot({ path: new URL("../public/og.png", import.meta.url).pathname });
await b.close();
console.log("wrote public/og.png");
