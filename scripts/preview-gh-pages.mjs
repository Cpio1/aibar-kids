/**
 * Локальный просмотр сборки для GitHub Pages: http://localhost:4174/aibar-kids/
 * (сначала: npm run build:gh-pages). Без зависимостей.
 */
import http from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";

const BASE = "/aibar-kids";
const OUT = path.resolve("out");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".pdf": "application/pdf" };

http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (!url.startsWith(`${BASE}/`)) {
      res.writeHead(302, { Location: `${BASE}/` }).end();
      return;
    }
    let file = path.join(OUT, url.slice(BASE.length));
    if (!file.startsWith(OUT)) return res.writeHead(403).end();
    try {
      if ((await fs.stat(file)).isDirectory()) file = path.join(file, "index.html");
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
      res.end(await fs.readFile(file));
    } catch {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(await fs.readFile(path.join(OUT, "404.html")).catch(() => "404"));
    }
  })
  .listen(4174, () => console.log(`http://localhost:4174${BASE}/`));
