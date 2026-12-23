// Tiny static server for the exported site: resolves /path to /path.html like most static hosts.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
const root = path.resolve(process.argv[2] || "out");
const port = Number(process.argv[3] || 4321);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
};
http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    const candidates = [url, `${url}.html`, path.join(url, "index.html")];
    for (const c of candidates) {
      const f = path.join(root, c);
      if (f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile()) {
        const type = types[path.extname(f)] || "application/octet-stream";
        const compressible = /text|javascript|svg|json|xml/.test(type);
        if (compressible && /\bbr\b/.test(req.headers["accept-encoding"] || "")) {
          res.writeHead(200, { "content-type": type, "content-encoding": "br", vary: "accept-encoding" });
          return fs.createReadStream(f).pipe(zlib.createBrotliCompress()).pipe(res);
        }
        res.writeHead(200, { "content-type": type });
        return fs.createReadStream(f).pipe(res);
      }
    }
    res.writeHead(404, { "content-type": "text/html" });
    fs.createReadStream(path.join(root, "404.html"))
      .on("error", () => res.end("404"))
      .pipe(res);
  })
  .listen(port, () => console.log(`http://localhost:${port}`));
