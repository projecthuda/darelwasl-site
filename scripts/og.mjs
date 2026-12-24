// Draws one share card per page (1200x630, small enough for WhatsApp previews) into public/og/<page>.jpg:
// the page's own heading beside the picture that opens it. No authority logos here: a card travels without
// the independence line. Reads the built pages, so run `npx next build` first, then: node scripts/og.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright

const root = fileURLToPath(new URL("..", import.meta.url));
const out = path.join(root, "out");
const dest = path.join(root, "public/og");
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });

const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const font = data("public/fonts/readex-pro-latin.woff2", "font/woff2");
const mark = fs.readFileSync(path.join(root, "public/mark-light.svg"), "utf8").replace("<svg ", '<svg class="mk" ');
const master = (name) => {
  const file = ["assets/art", "assets/photos"]
    .map((d) => `${d}/${name}.jpg`)
    .find((f) => fs.existsSync(path.join(root, f)));
  return data(file, "image/jpeg");
};

// These end in plain night at every edge, so they stand whole on the card beside the heading.
const NIGHT = ["books", "guide-legal-form", "guide-misa", "guide-bank", "guide-saudization", "guide-iqama"];
// Pages without a picture of their own take turns with the views of Jeddah.
const SPARE = ["jeddah-coast", "jeddah-port", "jeddah-lagoon", "jeddah-city", "jeddah-industry", "jeddah-night"];
let turn = 0;
// Every other picture sits in the site's 6/5 frame, so no printed word is cut.

const pages = fs
  .readdirSync(out, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".html") && !/404|_not-found/.test(f))
  .map((f) => ({ file: path.join(out, f), url: "/" + f.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "") }));

const b = await chromium.launch();
const reader = await b.newPage({ javaScriptEnabled: false });
for (const { file, url } of pages) {
  await reader.goto("about:blank");
  await reader.setContent(fs.readFileSync(file, "utf8").replace(/<(script|link)[^>]*>(?:[\s\S]*?<\/script>)?/g, ""));
  const { title, focus, ...found } = await reader.evaluate(() => {
    const img = document.querySelector("main .hero__photo img, main .hero__art img, main .phero__img img");
    return {
      title: document.querySelector("h1").textContent,
      name: img?.getAttribute("src").match(/([\w-]+)-\d+\.webp/)?.[1],
      focus: img?.style.getPropertyValue("--focus") || "50% 50%",
    };
  });
  const name = found.name ?? SPARE[turn++ % SPARE.length];
  const night = NIGHT.includes(name);
  const size = title.length > 58 ? 44 : title.length > 36 ? 50 : 60;
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<!doctype html><style>
@font-face{font-family:"Readex Pro";src:url(${font}) format("woff2");font-weight:160 700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:"Readex Pro";color:#fff;background:#00123c}
.img{position:absolute;background:url(${master(name)}) ${night ? "50% 50% / contain no-repeat" : `${focus} / cover`}}
.img{${night ? "inset:0 0 0 auto;width:580px" : "inset:90px 48px 90px auto;width:540px;border-radius:28px"}}
.in{position:absolute;inset:0 auto 0 0;width:612px;padding:60px 36px 60px 64px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:16px;font-weight:500;font-size:30px;letter-spacing:-.02em}
.mk{width:50px;height:auto}
h1{font-size:${size}px;font-weight:600;line-height:1.12;letter-spacing:-.028em;text-wrap:balance}
</style><div class="img"></div><div class="in"><div class="top">${mark}Wasl Arabia</div><h1></h1></div>`);
  await p.evaluate((t) => (document.querySelector("h1").textContent = t), title);
  await p.evaluate(() => document.fonts.ready);
  const to = path.join(dest, (url === "/" ? "home" : url.slice(1).replaceAll("/", "-")) + ".jpg");
  await p.screenshot({ path: to, type: "jpeg", quality: 84 });
  await p.close();
  console.log(path.basename(to), Math.round(fs.statSync(to).size / 1024) + " KB", name);
}
await b.close();
