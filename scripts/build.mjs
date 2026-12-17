// Static site generator for inntime.ca. Zero dependencies. Run: node scripts/build.mjs
// Inputs : data/menu.json (from the master catalogue v3), data/site.json (canonical company data)
// Outputs: site/*.html, site/assets/*, sitemap.xml, robots.txt
import { privacyNotice } from "./privacy-policy.mjs";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { spanishPages } from "./es-pages.mjs";
import { englishPages } from "./en-pages.mjs";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "site");
const menu = JSON.parse(readFileSync(join(root, "data/menu.json"), "utf8"));
// Keep source v3 intact; derive DoorDash pickup from the original base in cents.
for (const c of menu.categories) for (const i of c.items) {
  if (i.formats) {
    i.formats = i.formats.replace(/(\d+,\d{2})\s*\$\s*→\s*(\d+,\d{2})\s*\$/g, (_, base, delivery) => {
      const cents = Math.round(Number(base.replace(",", ".")) * 100);
      const pickup = (Math.round(cents * 115 / 100) / 100).toFixed(2).replace(".", ",");
      return base + " $ / " + pickup + " $ / " + delivery + " $";
    });
  }
  const baseCents = Math.round(i.pickup * 100);
  i.pickup = Math.round(baseCents * 115 / 100) / 100;
  // Preserve documented exceptions pending owner arbitration.
  if (c.name !== "Bol Choix du Chef" && !["Poutine Steak", "Gâteau Oréo", "(2) FROMAGE FETA"].includes(i.name)) {
    i.delivery = Math.round(baseCents * 120 / 100) / 100;
  }
}
const S = JSON.parse(readFileSync(join(root, "data/site.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const money = (n) => n.toFixed(2).replace(".", ",") + " $";
const phoneHref = "tel:" + S.phone.replace(/[^+\d]/g, "");
const addr = (l) => `${l.street}, ${l.city} ${l.region} ${l.postal}`;

const orderButtons = (cls = "") =>
  S.orderLinks.map((o) => `<a class="btn ${cls}" href="${esc(o.url)}" rel="noopener" target="_blank">${esc(o.label)}</a>`).join("");

const nav = (cur) => `
<a class="skip" href="#main">Aller au contenu</a>
<header class="top">
  <a class="brand" href="/" aria-label="${esc(S.brand)} — accueil"><span class="brand-mark" aria-hidden="true">IT</span><span>${esc(S.brandShort)}</span></a>
  <nav aria-label="Navigation principale">
    ${[["/", "Accueil"], ["/menu.html", "Menu"], ["/adresses.html", "Adresses"]]
      .map(([h, t]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
    <a href="/en/" lang="en">English</a>
  </nav>
  <a class="btn btn-sm" href="${phoneHref}">${esc(S.phone)}</a>
</header>`;

const foot = () => `
<footer class="foot">
  <div class="foot-grid">
    <div><strong>${esc(S.brand)}</strong><p>Une enseigne de ${esc(S.publicName)}.</p>
      <p><a href="${phoneHref}">${esc(S.phone)}</a> · <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
      <p>Tous les jours, ${esc(S.hours.label)}</p></div>
    <div><strong>Nos adresses</strong>${S.locations.map((l) => `<p>${esc(l.name)} — ${esc(addr(l))}</p>`).join("")}</div>
    <div><strong>Liens</strong><p><a href="/menu.html">Menu</a></p><p><a href="/adresses.html">Adresses</a></p><p><a href="/mentions-legales.html">Mentions légales</a></p></div>
  </div>
  <p class="small">© ${new Date().getFullYear()} ${esc(S.publicName)}. Prix en dollars canadiens, avant taxes.</p>
</footer>`;

const jsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: S.brand,
  url: S.url,
  telephone: S.phone,
  email: S.email,
  servesCuisine: ["Pizza", "Poutine"],
  priceRange: "$",
  foundingDate: S.founded,
  parentOrganization: { "@type": "Organization", name: S.publicName },
  department: S.locations.map((l) => ({
    "@type": "Restaurant",
    name: `${S.brand} — ${l.name}`,
    telephone: S.phone,
    address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: l.city, addressRegion: l.region, postalCode: l.postal, addressCountry: "CA" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: S.hours.opens, closes: S.hours.closes }],
  })),
});

const page = ({ file, title, desc, body, cur, ld = false }) => {
  const url = S.url.replace(/\/$/, "") + (file === "index.html" ? "/" : "/" + file);
  const html = `<!doctype html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="facebook-domain-verification" content="o6b8rquprc0oaleeb53op1fwovdcbz">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}"><meta property="og:locale" content="fr_CA">
<meta name="theme-color" content="#b3141b">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/style.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(jsonLd())}</script>` : ""}
</head>
<body>
${nav(cur)}
<main id="main">
${body}
</main>
${foot()}
${file === "menu.html" ? '<script src="/assets/menu.js" defer></script>' : ""}
</body>
</html>
`;
  writeFileSync(join(out, file), html);
  return url;
};

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "assets"), { recursive: true });

// ---------- assets ----------
writeFileSync(join(out, "assets/favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#b3141b"/><text x="32" y="43" font-family="Arial,Helvetica,sans-serif" font-size="30" font-weight="800" text-anchor="middle" fill="#ffd23f">IT</text></svg>\n`);
writeFileSync(join(out, "assets/style.css"), `:root{--red:#b3141b;--red-d:#8a0f15;--yellow:#ffd23f;--ink:#1d1a17;--mute:#5d564f;--bg:#fffaf0;--card:#fff;--line:#eadfc9}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:7rem}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg)}
a{color:var(--red-d)}a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid #1b5fd9;outline-offset:2px}
.skip{position:absolute;left:-999px;top:0;background:#fff;padding:.5rem 1rem;z-index:99}.skip:focus{left:0}
.top{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;padding:.75rem 1.25rem;background:var(--red);color:#fff;position:sticky;top:0;z-index:10}
.top a{color:#fff;text-decoration:none}.top nav{display:flex;gap:1rem;margin-left:auto}.top nav a{padding:.25rem .5rem;border-radius:.4rem}.top nav a[aria-current=page]{background:rgba(255,255,255,.2);font-weight:700}
.brand{display:flex;align-items:center;gap:.6rem;font-weight:800;font-size:1.15rem}.brand-mark{display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:.6rem;background:var(--yellow);color:var(--red-d);font-weight:900}
.btn{display:inline-block;background:var(--yellow);color:#2a1a00!important;font-weight:800;padding:.75rem 1.2rem;border-radius:.7rem;text-decoration:none;border:2px solid #2a1a00;margin:.25rem .4rem .25rem 0}
.btn:hover{background:#ffe27a}.btn-sm{padding:.35rem .8rem;margin:0;font-size:.95rem}.btn-alt{background:#fff}
.hero{background:linear-gradient(135deg,var(--red),var(--red-d));color:#fff;padding:3.5rem 1.25rem}
.hero>div{max-width:60rem;margin:auto}.hero h1{font-size:clamp(2rem,6vw,3.4rem);line-height:1.1;margin:.2rem 0 1rem}.hero .tag{display:inline-block;background:var(--yellow);color:var(--red-d);font-weight:800;padding:.2rem .7rem;border-radius:2rem}
.wrap{max-width:60rem;margin:auto;padding:2rem 1.25rem}.wrap h2{font-size:1.6rem;margin-top:2rem}
.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr))}
.card{background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:1.1rem}.card h3{margin:.1rem 0 .4rem}
.chips{display:flex;gap:.5rem;flex-wrap:wrap;margin:1rem 0;position:sticky;top:3.6rem;background:var(--bg);padding:.5rem 0;z-index:5}.chips a{border:1px solid var(--line);background:#fff;border-radius:2rem;padding:.25rem .8rem;text-decoration:none;font-size:.9rem}
.search{width:100%;padding:.8rem 1rem;border:2px solid var(--line);border-radius:.8rem;font-size:1rem}
.item{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--line);padding:.9rem 0}.item h3{margin:0;font-size:1.05rem}.item p{margin:.2rem 0;color:var(--mute);font-size:.92rem}
.price{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.price b{display:block;font-size:1.1rem}.price span{display:block;font-size:.82rem;color:var(--mute)}
.fmt{font-size:.82rem;color:var(--mute)}.empty{padding:1rem;background:#fff;border:1px dashed var(--line);border-radius:.8rem}[hidden]{display:none!important}
.note{background:#fff3c4;border:1px solid #e8cf6a;border-radius:.8rem;padding:.8rem 1rem;margin:1rem 0}
.foot{background:#1d1a17;color:#eee;padding:2rem 1.25rem;margin-top:3rem}.foot a{color:#ffd23f}.foot-grid{max-width:60rem;margin:auto;display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))}.foot p{margin:.3rem 0}.small{max-width:60rem;margin:1.5rem auto 0;font-size:.85rem;color:#bbb}
`);
writeFileSync(join(out, "assets/menu.js"), readFileSync(join(root, "scripts/menu-client.js"), "utf8"));
writeFileSync(join(out, "assets/style.css"), readFileSync(join(out, "assets/style.css"), "utf8") +
  readFileSync(join(root, "scripts/menu-extra.css"), "utf8"));

// ---------- pages ----------
const urls = [];
const orderBlock = `<p>${orderButtons()}<a class="btn btn-alt" href="${phoneHref}">Appeler ${esc(S.phone)}</a></p>`;

urls.push(page({
  file: "index.html", cur: "/", ld: true,
  title: `${S.brand} — Pizza, poutine et combos à Montréal`,
  desc: `${S.brand} : pizzas, poutines, combos et plats à partager à Montréal (NDG, Saint-Léonard, Hochelaga). Commandez en ligne ou appelez le ${S.phone}.`,
  body: `
<section class="hero"><div>
  <span class="tag">Une enseigne de ${esc(S.publicName)}</span>
  <h1>${esc(S.brand)} : pizzas, poutines et combos à Montréal</h1>
  <p>Pizzas classiques, poutines, trios et combos à partager. Sur place, pour emporter ou en livraison.</p>
  ${orderBlock}
  <p>Ouvert tous les jours, ${esc(S.hours.label)}</p>
</div></section>
<section class="wrap">
  <h2>Comment commander</h2>
  <div class="grid">
    <div class="card"><h3>1. Choisissez</h3><p>Parcourez le <a href="/menu.html">menu complet</a>, avec les prix en succursale et en livraison.</p></div>
    <div class="card"><h3>2. Commandez</h3><p>En ligne par les boutons ci-dessus, ou par téléphone au <a href="${phoneHref}">${esc(S.phone)}</a>.</p></div>
    <div class="card"><h3>3. Savourez</h3><p>Ramassage dans l'une de nos trois adresses, ou livraison à la maison.</p></div>
  </div>
  <h2>Nos adresses</h2>
  <div class="grid">${S.locations.map((l) => `<div class="card"><h3>${esc(l.name)}</h3><p>${esc(addr(l))}</p><p><a href="${phoneHref}">${esc(S.phone)}</a></p></div>`).join("")}</div>
  <p class="note">Ramassage DoorDash = prix de base + 15 %. Livraison = prix de base + 20 %, sauf exceptions du catalogue. Taxes en sus.</p>
</section>`,
}));

const menuNav = menu.categories.map((c) => `<a href="#${slug(c.name)}">${esc(c.name)}</a>`).join("");
const itemHtml = (c, i, idx) => `
<article class="item" data-item-key="${slug(c.name)}-${idx + 1}">
  <div class="item-info"><h3>${esc(i.name)}</h3>${i.description ? `<p>${esc(i.description)}</p>` : ""}${i.formats ? `<p class="fmt">Formats (base / ramassage DoorDash / livraison) : ${esc(i.formats)}</p>` : ""}</div>
  <div class="item-actions"><button type="button" class="favorite-toggle" aria-pressed="false" aria-label="Ajouter ${esc(i.name)} aux favoris" title="Ajouter aux favoris">☆</button>
  <div class="price">${i.formats ? "<span>dès</span>" : ""}<b class="price-pickup">${money(i.pickup)}</b><b class="price-delivery" hidden>${money(i.delivery)}</b><span class="price-pickup-caption">ramassage DoorDash</span><span class="price-delivery-caption" hidden>livraison — avant frais</span></div></div>
</article>`;
urls.push(page({
  file: "menu.html", cur: "/menu.html",
  title: `Menu — ${S.brand}`,
  desc: `Le menu complet de ${S.brand} : pizzas, combos, trios, poutines, sous-marins, desserts et plus. Prix en succursale et en livraison.`,
  body: `
<section class="wrap">
  <h1>Menu</h1>
  <p class="note">Prix en dollars canadiens avant taxes et frais. Choisissez le mode ci-dessous pour consulter les <strong>prix du catalogue</strong> ramassage ou livraison. Les prix réellement facturés peuvent varier selon la plateforme et la succursale. Les Bols Choix du Chef ont des prix catalogue en ligne distincts.</p>
  ${orderBlock}
  <div class="menu-tools" aria-label="Préférences du menu">
    <fieldset class="mode-selector"><legend>Afficher les prix</legend>
      <label><input type="radio" name="price-mode" value="pickup" checked> Ramassage</label>
      <label><input type="radio" name="price-mode" value="delivery"> Livraison</label>
    </fieldset>
    <button id="favorites-only" class="menu-tool" type="button" aria-pressed="false">☆ Mes favoris (<span id="favorites-count">0</span>)</button>
    <button id="print-menu" class="menu-tool" type="button">Imprimer le menu</button>
  </div>
  <label for="q" class="small" style="color:var(--mute);margin:0">Chercher un plat</label>
  <input id="q" class="search" type="search" placeholder="Ex. : pizza, poutine, combo, trio…" autocomplete="off">
  <nav class="chips" aria-label="Catégories du menu">${menuNav}</nav>
  <p id="visible-count" role="status" aria-live="polite"></p>
  <p id="none" class="empty" hidden>Aucun plat ne correspond à cette recherche.</p>
  ${menu.categories.map((c) => `<section id="${slug(c.name)}" data-cat><h2>${esc(c.name)}</h2>${c.items.map((i, idx) => itemHtml(c, i, idx)).join("")}</section>`).join("\n")}
</section>`,
}));

urls.push(page({
  file: "adresses.html", cur: "/adresses.html",
  title: `Adresses et heures — ${S.brand}`,
  desc: `Les trois adresses de ${S.brand} à Montréal : NDG, Saint-Léonard et Hochelaga. Ouvert tous les jours, ${S.hours.label}.`,
  body: `
<section class="wrap"><h1>Adresses et heures</h1>
  <p>Ouvert tous les jours, ${esc(S.hours.label)}. Téléphone (toutes les adresses) : <a href="${phoneHref}">${esc(S.phone)}</a>.</p>
  <div class="grid">${S.locations.map((l) => `<div class="card"><h2 style="margin-top:0">${esc(l.name)}</h2><address style="font-style:normal">${esc(l.street)}<br>${esc(l.city)} ${esc(l.region)} ${esc(l.postal)}</address><p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(addr(l))}" rel="noopener" target="_blank">Voir sur la carte</a></p></div>`).join("")}</div>
  ${orderBlock}
</section>`,
}));

urls.push(page({
  file: "mentions-legales.html", cur: "",
  title: `Mentions légales — ${S.brand}`,
  desc: `Mentions légales du site ${S.domain}.`,
  body: `
<section class="wrap"><h1>Mentions légales</h1>
  <p>Le site ${esc(S.domain)} présente l'enseigne ${esc(S.brand)}, exploitée sous le nom public ${esc(S.publicName)}.</p>
  <p><strong>Entité légale :</strong> ${esc(S.legal.name)} — NEQ ${esc(S.legal.neq)}.<br>
  <strong>Siège :</strong> ${esc(S.legal.hq)}.<br>
  <strong>Contact :</strong> <a href="${phoneHref}">${esc(S.phone)}</a> · <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
  <p>Les prix sont en dollars canadiens et s'entendent avant taxes. Les informations de ce site peuvent changer sans préavis.</p>
</section>`,
}));

writeFileSync(join(out, "404.html"), readFileSync(join(out, "mentions-legales.html"), "utf8")
  .replace(/<title>.*?<\/title>/, `<title>Page introuvable — ${esc(S.brand)}</title>`)
  .replace(/<section class="wrap">[\s\S]*?<\/section>/, `<section class="wrap"><h1>Page introuvable</h1><p><a href="/">Retour à l'accueil</a> ou <a href="/menu.html">voir le menu</a>.</p></section>`)
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">'));

writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${S.url.replace(/\/$/, "")}/sitemap.xml\n`);
console.log(`built ${urls.length} pages, ${menu.categories.reduce((n, c) => n + c.items.length, 0)} menu items -> site/`);

// English UI built from the SAME catalogue; no invented products or prices.
const english = {...englishPages(S,menu), ...spanishPages(S,menu)};
for (const [relative,html] of Object.entries(english)) {
  const target = join(out,relative);
  mkdirSync(dirname(target),{recursive:true});
  writeFileSync(target,html);
}
const mapBefore = readFileSync(join(out,"sitemap.xml"),"utf8");
const enUrls = Object.keys(english).filter(name => !name.endsWith("404.html"))
  .map(name => S.url.replace(/\/$/,"") + "/" + (name.endsWith("/index.html") ? name.replace("index.html","") : name));
writeFileSync(join(out,"sitemap.xml"),mapBefore.replace("</urlset>",
  enUrls.map(url => "<url><loc>"+url+"</loc></url>").join("\n") + "\n</urlset>"));

 // Attach language controls to every generated FR/EN page. Spanish routes are
 // enabled only after their corresponding pages exist.
 const languageSource = readFileSync(join(root,"scripts/language-client.js"),"utf8");
 writeFileSync(join(out,"assets/language.js"),languageSource);
 writeFileSync(join(out,"assets/signup.js"),readFileSync(join(root,"scripts/signup-client.js"),"utf8"));
 writeFileSync(join(out,"assets/verify.js"),readFileSync(join(root,"scripts/verify-client.js"),"utf8"));
 writeFileSync(join(out,"assets/help.js"),readFileSync(join(root,"scripts/help-client.js"),"utf8"));
 writeFileSync(join(out,"assets/privacy.js"),readFileSync(join(root,"scripts/privacy-client.js"),"utf8"));
 writeFileSync(join(out,"assets/consent.js"),readFileSync(join(root,"scripts/consent-client.js"),"utf8"));
 const cssPath=join(out,"assets/style.css");
 writeFileSync(cssPath,readFileSync(cssPath,"utf8")+"\n.customer-help{position:relative;display:flex;flex-direction:column;align-items:flex-end;padding:8px 12px;background:var(--bg,#fff);max-width:100%;box-sizing:border-box}.customer-help button{min-height:44px;padding:8px 16px;border-radius:24px}.customer-help div{padding:8px;max-width:100%}.customer-help div[hidden]{display:none}\n@media(max-width:480px){header,nav,.wrap,main,section{min-width:0;max-width:100%;box-sizing:border-box}header,nav{flex-wrap:wrap}.language-control{max-width:100%;display:flex;flex-wrap:wrap;gap:4px}select,button,input,img{max-width:100%;box-sizing:border-box}main,footer{overflow-wrap:anywhere}.grid>*{min-width:0}}\n");
 for (const file of ["index.html","menu.html","adresses.html","mentions-legales.html","404.html"]) {
   for (const lang of ["fr","en","es"]) {
     const relative = lang==="fr"?file:lang+"/"+file;
     const target=join(out,relative);
     const suffix=file==="index.html"?"":file;
     const routes={fr:"/"+suffix,en:"/en/"+suffix,es:"/es/"+suffix};
     const control='<label class="language-control"><span>FR / EN / ES</span> <select data-language-select data-routes="'+esc(JSON.stringify(routes))+'" aria-label="'+(lang==="fr"?"Langue":lang==="es"?"Idioma":"Language")+'"><option value="fr"'+(lang==="fr"?" selected":"")+'>Français</option><option value="en"'+(lang==="en"?" selected":"")+'>English</option><option value="es"'+(lang==="es"?" selected":"")+'>Español</option></select></label>';
     const html=readFileSync(target,"utf8").replace("</header>",control+"</header>").replace("</body>",'<script src="/assets/language.js" defer></script><script src="/assets/signup.js" defer></script><script src="/assets/help.js" defer></script><script src="/assets/privacy.js" defer></script><script src="/assets/consent.js" defer></script></body>');
     writeFileSync(target,file==="mentions-legales.html"?html.replace("</main>",'<section class="wrap"><h2>'+esc(privacyNotice[lang].title)+'</h2>'+privacyNotice[lang].paragraphs.map(p=>"<p>"+esc(p)+"</p>").join("")+"</section></main>"):html);
   }
 }
