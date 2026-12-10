// No external network: requests only a short-lived localhost preview server.
// The build must have run before this script.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createSiteServer } from "./serve.mjs";

const server = createSiteServer();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = server.address();
assert(address && typeof address !== "string");
const base = `http://127.0.0.1:${address.port}`;
async function verify(path, status, type, includes) {
  const res = await fetch(base + path);
  assert.equal(res.status, status, `HTTP status ${path}`);
  assert.match(res.headers.get("content-type") ?? "", type, `Content-Type ${path}`);
  if (includes) assert.match(await res.text(), includes, `Content ${path}`);
}
try {
  await verify("/", 200, /text\/html/, /Pizza Inntime/);
  await verify("/menu.html", 200, /text\/html/, /FRITES\/POUTINES/);
  await verify("/adresses.html", 200, /text\/html/, /Saint-Léonard/);
  await verify("/mentions-legales.html", 200, /text\/html/, /Quadro Holdings/);
  await verify("/assets/menu.js", 200, /text\/javascript/);
  await verify("/assets/style.css", 200, /text\/css/);
  await verify("/sitemap.xml", 200, /application\/xml/);
  await verify("/robots.txt", 200, /text\/plain/);
  await verify("/en/", 200, /text\/html/, /Pizza Inntime/);
  await verify("/en/menu.html", 200, /text\/html/, /Menu/);
  await verify("/en/adresses.html", 200, /text\/html/, /Locations/);
  await verify("/en/mentions-legales.html", 200, /text\/html/, /Legal information/);
  await verify("/en/404.html", 200, /text\/html/, /Page not found/);
  await verify("/page-inconnue", 404, /text\/html/);
  await verify("/..%2f..%2fREADME.md", 404, /text\/html/);
  await verify("/%ZZ", 400, /text\/plain/);
  console.log("OK — 16 localhost HTTP checks; no external requests.");
} finally {
  await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
}
