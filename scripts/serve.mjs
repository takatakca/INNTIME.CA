// Local preview: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain" };
createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const f = join(dir, p);
  if (!f.startsWith(dir) || !existsSync(f)) { res.writeHead(404, { "content-type": types[".html"] }); return res.end(readFileSync(join(dir, "404.html"))); }
  res.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" }); res.end(readFileSync(f));
}).listen(+process.argv[2] || 8080, () => console.log("http://localhost:" + (process.argv[2] || 8080)));
