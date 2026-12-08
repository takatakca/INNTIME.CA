// Verifies the built site against the canonical data and the price rules. Run after build.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const menu = JSON.parse(readFileSync(join(root, "data/menu.json"), "utf8"));
const S = JSON.parse(readFileSync(join(root, "data/site.json"), "utf8"));
const errs = [];
const bad = (m) => errs.push(m);
// Known catalogue exceptions (flagged in the catalogue for owner verification, kept as written)
const KNOWN = new Set(["Poutine Steak", "Gâteau Oréo", "(2) FROMAGE FETA"]);
let n = 0;
for (const c of menu.categories) for (const i of c.items) {
  n++;
  if (!(i.pickup > 0) || !(i.delivery > 0)) { bad(`price missing: ${i.name}`); continue; }
  const factor = c.name === "Bol Choix du Chef" ? 1.4 : 1.2;
  if (Math.abs(i.pickup * factor - i.delivery) > 0.011 && !KNOWN.has(i.name)) bad(`price rule broken: ${i.name} ${i.pickup} x${factor} != ${i.delivery}`);
}
if (n !== 198) bad(`expected 198 items, got ${n}`);
const enMenu = readFileSync(join(root,"site/en/menu.html"),"utf8");
if ((enMenu.match(/<article class="item" data-item-key=/g) ?? []).length !== n) bad("English menu item count mismatch");
if (!enMenu.includes('lang="en-CA"')) bad("English menu lang missing");
const enMap = readFileSync(join(root,"site/sitemap.xml"),"utf8");
if (!enMap.includes("/en/menu.html") || !enMap.includes("/en/")) bad("English sitemap incomplete");
const esMenu = readFileSync(join(root,"site/es/menu.html"),"utf8");
if (!esMenu.includes('lang="es-CA"')) bad("Spanish menu lang missing");
if ((esMenu.match(/<article class="item" data-item-key=/g) ?? []).length !== n) bad("Spanish menu item count mismatch");
for (const lang of ["fr","en","es"]) for (const file of ["index.html","menu.html","adresses.html","mentions-legales.html","404.html"]) {
  const html=readFileSync(join(root,"site",lang==="fr"?"":lang,file),"utf8");
  for (const token of ["data-language-select",'value="fr"','value="en"','value="es"',"/assets/language.js"]) if (!html.includes(token)) bad(lang+"/"+file+" missing "+token);
}
const builtMenu = readFileSync(join(root, "site/menu.html"), "utf8");
// Verify rendered prices for every product in both languages, independently of generator.
for (const [lang, markup] of [["fr", builtMenu], ["en", enMenu], ["es", esMenu]]) {
  const rows = [...markup.matchAll(/<article class="item"[^>]*>([\s\S]*?)<\/article>/g)];
  const items = menu.categories.flatMap(c => c.items.map(i => ({...i, category:c.name})));
  const cents = v => Math.round(v * 100);
  const parse = v => cents(Number(v.replace(/[^\d,.]/g, "").replace(",", ".")));
  for (let k=0;k<items.length;k++) {
    const i=items[k], row=rows[k]?.[1] || "";
    const p=row.match(/class="price-pickup">([^<]+)/)?.[1];
    const d=row.match(/class="price-delivery" hidden>([^<]+)/)?.[1];
    const base=cents(i.pickup);
    const expectedDelivery=i.category==="Bol Choix du Chef" || KNOWN.has(i.name) ? cents(i.delivery) : Math.round(base*120/100);
    if (!p || parse(p)!==Math.round(base*115/100)) bad(`${lang} pickup mismatch: ${i.name}`);
    if (!d || parse(d)!==expectedDelivery) bad(`${lang} delivery mismatch: ${i.name}`);
  }
}
// Verify each variant independently in both rendered languages.
for (const [lang, markup] of [["fr", builtMenu], ["en", enMenu], ["es", esMenu]]) {
  const rows = [...markup.matchAll(/<article class="item"[^>]*>([\s\S]*?)<\/article>/g)];
  let count = 0;
  menu.categories.flatMap(c => c.items).forEach((i,k) => {
    if (!i.formats) return;
    const expected = [...i.formats.matchAll(/(\d+,\d{2})\s*\$\s*→\s*(\d+,\d{2})\s*\$/g)];
    const actual = [...(rows[k]?.[1] || "").matchAll(/(\d+,\d{2})\s*\$\s*\/\s*(\d+,\d{2})\s*\$\s*\/\s*(\d+,\d{2})\s*\$/g)];
    if (actual.length !== expected.length) bad(lang+" variant count: "+i.name);
    expected.forEach((v,j) => {
      count++;
      const cents = x => Math.round(Number(x.replace(",", "."))*100);
      const a=actual[j];
      if (!a || cents(a[1])!==cents(v[1]) || cents(a[2])!==Math.round(cents(v[1])*115/100) || cents(a[3])!==Math.round(cents(v[1])*120/100) || a[3]!==v[2]) bad(lang+" variant mismatch: "+i.name+" #"+j);
    });
  });
  if (count!==103) bad(lang+" expected 103 variants, got "+count);
}
const keys = [...builtMenu.matchAll(/<article class="item" data-item-key="([^"]+)"/g)].map((m) => m[1]);
if (keys.length !== n || new Set(keys).size !== n) bad("menu favorite keys are missing or duplicated");
for (const control of ['id="favorites-only"', 'id="favorites-count"', 'name="price-mode"', 'id="print-menu"', 'id="visible-count"']) {
  if (!builtMenu.includes(control)) bad("missing menu control: " + control);
}
const menuClient = readFileSync(join(root, "site/assets/menu.js"), "utf8");
if (!menuClient.includes("localStorage") || !menuClient.includes("priceMode")) bad("menu preferences script missing");

if (menu.categories.length !== 19) bad(`expected 19 categories, got ${menu.categories.length}`);
const html = readdirSync(join(root, "site")).filter((f) => f.endsWith(".html")).map((f) => [f, readFileSync(join(root, "site", f), "utf8")]);
const all = html.map(([, h]) => h).join("\n");
for (const need of [S.phone, S.email, "6280 av. Somerled", "H3X 2B6", "5839 rue Jean-Talon E", "H1S 1M4", "3583 rue Sainte-Catherine E", "H1W 3E4", "Groupe TAKATAK", "1176760537", "Pizza Inntime (INN TIME)"])
  if (!all.includes(need)) bad(`canonical value missing from site: ${need}`);
for (const [f, h] of html) {
  if (/24\s*\/\s*7|24h\/24|wordpress|mongodb|wp-content/i.test(h)) bad(`forbidden term in ${f}`);
  if (/\{\{/.test(h)) bad(`unfilled placeholder in ${f}`);
  if (f !== "404.html" && !/<h1[ >]/.test(h)) bad(`no h1 in ${f}`);
}
// Legal entity must only appear on the legal page
for (const [f, h] of html) if (f !== "mentions-legales.html" && /Quadro|NEQ/.test(h)) bad(`legal entity outside mentions: ${f}`);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`OK — ${n} items, ${html.length} pages, canonical data present`);
