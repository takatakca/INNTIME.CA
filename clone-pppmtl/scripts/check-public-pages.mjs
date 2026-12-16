// Verify the built Nitro artifact over loopback, without following a public URL.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, HOST: "127.0.0.1", PORT: "0" },
  stdio: ["ignore", "pipe", "inherit"],
});
const exited = once(server, "exit");
try {
  let address;
  let output = "";
  server.stdout.on("data", (chunk) => {
    output += chunk;
    address = output.match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];
  });
  for (let i = 0; !address && server.exitCode === null && i < 100; i++) await delay(100);
  assert.ok(address, "The test server did not publish a loopback address");
  async function read(path, status = 200) {
    const url = new URL(path, address);
    assert.equal(url.origin, new URL(address).origin);
    const response = await fetch(url, {
      headers: { "X-Forwarded-Host": "inntime.ca" },
      redirect: "manual",
    });
    assert.equal(response.status, status, path);
    return response.text();
  }
  const health = JSON.parse(await read("/healthz"));
  assert.equal(health.service, "pizza-inntime");
  if (process.env.GITHUB_SHA) assert.equal(health.commit, process.env.GITHUB_SHA);
  const sitemap = await read("/sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url));
  assert.ok(urls.some((url) => url.pathname === "/menu"));
  assert.ok(urls.some((url) => url.pathname.startsWith("/locations/")));
  assert.equal(new Set(urls.map(String)).size, urls.length);
  for (const url of urls) {
    assert.equal(url.origin, "https://inntime.ca");
    const html = await read(url.pathname);
    if (url.pathname.startsWith("/locations/")) {
      assert.match(html, /<title>Pizza Inntime/);
      assert.match(html, /tel:\+14509994999/);
    }
    assert.match(html, /<main[\s>]/);
    assert.match(html, /<h1[\s>]/);
  }
  await read("/inconnue-verification-ci", 404);
  console.log(`${urls.length} sitemap pages, service identity and 404 verified.`);
} finally {
  server.kill();
  await exited;
}
