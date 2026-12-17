// Local preview server only; never performs an external request.
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { join, dirname, extname, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const siteDir = resolve(dirname(fileURLToPath(import.meta.url)), "..", "site");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

function send404(res) {
  res.writeHead(404, { "content-type": types[".html"], "x-content-type-options": "nosniff" });
  res.end(readFileSync(join(siteDir, "404.html")));
}

export function createSiteServer({api} = {}) {
  return createServer(async (req, res) => {
    if (api && await api(req,res)) return;
    // Decode once; reject malformed escapes rather than crashing the server.
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    } catch {
      res.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
      res.end("Requête invalide");
      return;
    }
    if (pathname.includes("\0")) {
      res.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
      res.end("Requête invalide");
      return;
    }
    if (pathname.endsWith("/")) pathname += "index.html";
    const target = resolve(siteDir, "." + pathname);
    const child = relative(siteDir, target);
    if (child === ".." || child.startsWith(".." + "/") || child.startsWith(".." + "\\") || isAbsolute(child)) {
      return send404(res);
    }
    let file;
    try {
      if (!statSync(target).isFile()) return send404(res);
      file = readFileSync(target);
    } catch {
      return send404(res);
    }
    res.writeHead(200, {
      "content-type": types[extname(target)] || "application/octet-stream",
      "x-content-type-options": "nosniff",
    });
    res.end(file);
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] ?? 8080);
  createSiteServer().listen(port, "127.0.0.1", () => {
    console.log("http://127.0.0.1:" + port);
  });
}
