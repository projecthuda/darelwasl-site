// Tests the "One thing at a time" rules of DESIGN.md in a browser, on every page and at eight widths:
//   node scripts/serve.mjs out 4321 & node scripts/check-separation.mjs [base] [widths]
// No two neighbouring sections share a colour, content keeps clear of section edges, no text lies on a picture
// or on other text, and a picture keeps its distance from the text around it.
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright"); // uses the machine-wide Playwright
const base = process.argv[2] || "http://localhost:4321";
const P = [
  "/",
  "/saudi",
  "/saudi/foreign-investors",
  "/saudi/entrepreneur",
  "/saudi/gcc",
  "/saudi/activation",
  "/saudi/pro-services",
  "/saudi/more-services",
  "/saudi/whats-included",
  "/saudi/licences",
  "/saudi/licences/trading",
  "/saudi/licences/healthcare",
  "/cost-estimate",
  "/about",
  "/contact",
  "/guides",
  "/guides/llc-vs-branch-saudi-arabia",
  "/guides/misa-investment-registration",
  "/guides/company-setup-saudi-arabia",
  "/guides/saudi-government-portals",
  "/guides/premium-residency-saudi-arabia",
  "/guides/trademark-registration-saudi-arabia",
  "/resources/faqs",
  "/privacy",
  "/credits",
  "/404",
];
const W = (process.argv[3] || "360,390,600,820,1000,1280,1440,1920").split(",").map(Number);
(async () => {
  const b = await chromium.launch();
  let n = 0;
  const bad = [];
  const jobs = W.flatMap((w) => P.map((u) => [w, u]));
  await Promise.all(
    [0, 1, 2, 3].map(async () => {
      const p = await b.newPage({ reducedMotion: "reduce" });
      let j;
      while ((j = jobs.shift())) {
        const [w, u] = j;
        await p.setViewportSize({ width: w, height: 900 });
        await p.goto(base + u, { waitUntil: "domcontentloaded" });
        await p.evaluate(() => document.fonts.ready);
        n++;
        const r = await p.evaluate(() => {
          const out = [];
          const Y = (e) => {
            const r = e.getBoundingClientRect();
            return { l: r.left, r: r.right, t: r.top + scrollY, b: r.bottom + scrollY, w: r.width, h: r.height };
          };
          const vis = (e) => {
            const r = e.getBoundingClientRect();
            return (
              r.width > 2 &&
              r.height > 2 &&
              !e.closest(".visually-hidden,[hidden],.site-header,thead,caption") &&
              e.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true })
            );
          };
          const col = (e) => {
            const c = getComputedStyle(e).backgroundColor;
            return c === "rgba(0, 0, 0, 0)" ? "rgb(255, 255, 255)" : c;
          };
          const bands = [...document.querySelectorAll("main > *"), document.querySelector(".site-footer")].filter(
            (e) => e && e.offsetHeight > 40,
          );
          bands.forEach((e, i) => {
            if (i && col(e) === col(bands[i - 1]))
              out.push(`same colour: ${bands[i - 1].className} | ${e.className} ${col(e)}`);
          });
          // text rectangles, line by line
          const T = [];
          const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          let x;
          while ((x = tw.nextNode())) {
            if (
              !x.data.trim() ||
              !vis(x.parentElement) ||
              x.parentElement.closest("script,style,select,.skip,svg,.sheets")
            )
              continue;
            const g = document.createRange();
            g.selectNodeContents(x);
            for (const q of g.getClientRects())
              if (q.width > 3)
                T.push({
                  l: q.left,
                  r: q.right,
                  t: q.top + scrollY + q.height * 0.2,
                  b: q.bottom + scrollY - q.height * 0.2,
                  e: x.parentElement,
                  s: x.data.trim().slice(0, 30),
                });
          }
          const I = [...document.querySelectorAll("main .photo")]
            .filter(vis)
            .map((e) => ({ ...Y(e), n: e.className, edge: !!e.closest(".hero__photo") }));
          const hit = (a, c) => a.l < c.r - 1 && c.l < a.r - 1 && a.t < c.b - 1 && c.t < a.b - 1;
          for (const i of I)
            for (const t of T) {
              if (hit(i, t)) out.push(`text on picture: "${t.s}" on ${i.n}`);
              else if (t.l < i.r && i.l < t.r) {
                const g = Math.max(t.t - i.b, i.t - t.b);
                if (g < 12) out.push(`${Math.round(g)}px between "${t.s}" and ${i.n}`);
              }
            }
          for (let a = 0; a < T.length; a++)
            for (let c = a + 1; c < Math.min(T.length, a + 60); c++)
              if (hit(T[a], T[c])) out.push(`text on text: "${T[a].s}" / "${T[c].s}"`);
          for (let a = 0; a < I.length; a++)
            for (let c = a + 1; c < I.length; c++) if (hit(I[a], I[c])) out.push("picture on picture");
          // content keeps clear of the edges of its band (the home photo runs to the edges on purpose)
          for (const e of bands) {
            const k = Y(e);
            const inside = [
              ...T.filter((t) => e.contains(t.e)),
              ...I.filter((i) => !i.edge && i.t >= k.t - 2 && i.b <= k.b + 2),
            ];
            if (!inside.length) continue;
            const top = Math.min(...inside.map((q) => q.t)) - k.t,
              bot = k.b - Math.max(...inside.map((q) => q.b));
            const need = e.matches(".section,.close") ? 64 : e.matches(".logo-band") ? 56 : 24;
            if (top < need && !e.matches(".guide-section"))
              out.push(`${Math.round(top)}px above content in ${e.className}`);
            if (bot < need) out.push(`${Math.round(bot)}px under content in ${e.className}`);
          }
          return [...new Set(out)];
        });
        r.forEach((x) => bad.push(`${w} ${u}  ${x}`));
      }
    }),
  );
  const by = {};
  bad.forEach((x) => {
    const [w, u, ...m] = x.split(" ");
    const k = u + " " + m.join(" ").trim();
    (by[k] ||= []).push(w);
  });
  Object.entries(by)
    .slice(0, 60)
    .forEach(([k, v]) => console.log(v.join(","), k));
  console.log("checked", n, "page views, problems:", bad.length);
  await b.close();
  process.exitCode = bad.length ? 1 : 0;
})();
