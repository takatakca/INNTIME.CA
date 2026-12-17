export function englishPages(S,M){
  const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const slug=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const cash=x=>x.toFixed(2).replace(".",",")+"\u00a0$";
  const host=S.url.replace(/\/$/,"");
  const phone="tel:"+S.phone.replace(/[^+\d]/g,"");
  const adr=x=>x.street+", "+x.city+" "+x.region+" "+x.postal;
  const links=[
    ["Home","/en/"],["Menu","/en/menu.html"],["Locations","/en/adresses.html"]
  ];
  const order='<p>'+S.orderLinks.map(x=>'<a class="btn" href="'+esc(x.url)+'" rel="noopener noreferrer" target="_blank">'+esc(x.url.includes('doordash.com')?'Order on DoorDash':'Order online')+'</a>').join("")+
    '<a class="btn btn-alt" href="'+phone+'">Call '+esc(S.phone)+'</a></p>';
  const cards=S.locations.map(x=>'<div class="card"><h2>'+esc(x.name)+'</h2><address>'+esc(x.street)+'<br>'+esc(x.city)+' '+esc(x.region)+' '+esc(x.postal)+'</address><p><a href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(adr(x))+'" rel="noopener noreferrer" target="_blank">Get directions</a></p></div>').join("");
  function page(file,fr,title,desc,body,options={}){
    const enPath="/en/"+(file==="index.html"?"":file);
    const canonical=host+enPath;
    const nav=links.map(([label,href])=>'<a href="'+href+'"'+(href===enPath?' aria-current="page"':'')+'>'+label+'</a>').join("");
    const alt=options.noindex?'<meta name="robots" content="noindex">':
      '<link rel="canonical" href="'+esc(canonical)+'"><link rel="alternate" hreflang="fr-CA" href="'+esc(host+fr)+'"><link rel="alternate" hreflang="en-CA" href="'+esc(canonical)+'">';
    return '<!doctype html>\n<html lang="en-CA">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="facebook-domain-verification" content="o6b8rquprc0oaleeb53op1fwovdcbz">'+
      '<title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'">'+alt+
      '<meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:locale" content="en_CA">'+
      '<meta name="theme-color" content="#b3141b"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/style.css"></head>\n'+
      '<body><a class="skip" href="#main">Skip to content</a><header class="top"><a class="brand" href="/en/" aria-label="'+esc(S.brand)+' home"><span class="brand-mark" aria-hidden="true">IT</span><span>'+esc(S.brandShort)+'</span></a>'+
      '<nav aria-label="Main navigation">'+nav+'<a href="'+esc(fr)+'" lang="fr">Français</a></nav><a class="btn btn-sm" href="'+phone+'">'+esc(S.phone)+'</a></header>\n'+
      '<main id="main">'+body+'</main>\n<footer class="foot"><div class="foot-grid">'+
      '<div><strong>'+esc(S.brand)+'</strong><p>A '+esc(S.publicName)+' restaurant.</p><p><a href="'+phone+'">'+esc(S.phone)+'</a></p></div>'+
      '<div><strong>Our locations</strong>'+S.locations.map(x=>'<p>'+esc(x.name)+' — '+esc(adr(x))+'</p>').join("")+'</div>'+
      '<div><strong>Links</strong><p><a href="/en/menu.html">Menu</a></p><p><a href="/en/adresses.html">Locations</a></p><p><a href="/en/mentions-legales.html">Legal</a></p></div>'+
      '</div><p class="small">© '+new Date().getFullYear()+' '+esc(S.publicName)+'. Prices in CAD before tax.</p></footer>'+
      (file==="menu.html"?'<script src="/assets/menu.js" defer></script>':"")+'</body>\n</html>\n';
  }
  const home=page("index.html","/",S.brand+" — Pizza, poutine and combos in Montréal",
    "Official Pizza Inntime menu, Montréal locations, pickup and delivery options.",
    '<section class="hero"><div><span class="tag">A '+esc(S.publicName)+' brand</span><h1>'+esc(S.brand)+' — Pizza, poutine and combos in Montréal</h1>'+
    '<p>Browse our official menu with pickup and delivery catalogue prices. Ordering is handled by the linked ordering providers.</p>'+order+'</div></section>'+
    '<section class="wrap"><h2>Explore the menu</h2><p>'+M.categories.reduce((n,c)=>n+c.items.length,0)+' dishes across '+M.categories.length+' categories. Search, compare catalogue prices, and save favorites on your own device.</p>'+
    '<p><a class="btn" href="/en/menu.html">Explore our menu</a></p><h2>Our Montréal locations</h2><div class="grid">'+cards+'</div></section>');
  const menuSections=M.categories.map(cat=>
    '<section id="'+slug(cat.name)+'" data-cat><h2>'+esc(cat.name)+'</h2>'+
    cat.items.map((i,index)=>
      '<article class="item" data-item-key="'+slug(cat.name)+'-'+(index+1)+'">'+
      '<div class="item-info"><h3>'+esc(i.name)+'</h3>'+(i.description?'<p>'+esc(i.description)+'</p>':"")+
      (i.formats?'<p class="fmt">Formats (base / DoorDash pickup / delivery): '+esc(i.formats)+'</p>':"")+'</div>'+
      '<div class="item-actions"><button type="button" class="favorite-toggle" aria-pressed="false" aria-label="Save '+esc(i.name)+' as a favorite" title="Add to favorites">☆</button>'+
      '<div class="price">'+(i.formats?'<span>from</span>':"")+
      '<b class="price-pickup">'+cash(i.pickup)+'</b><b class="price-delivery" hidden>'+cash(i.delivery)+'</b>'+
      '<span class="price-pickup-caption">DoorDash pickup</span><span class="price-delivery-caption" hidden>delivery — before fees</span></div></div></article>'
    ).join("")+'</section>'
  ).join("\n");
  const menuNav=M.categories.map(cat=>'<a href="#'+slug(cat.name)+'">'+esc(cat.name)+'</a>').join("");
  const menuBody='<section class="wrap"><h1>Menu</h1>'+
    '<p class="note">Official catalogue prices in CAD before taxes and fees. Choose pickup or delivery to compare. Final prices and availability are confirmed by each ordering provider and may differ by location. Product names and descriptions remain as supplied in the approved master catalogue.</p>'+
    order+'<div class="menu-tools" aria-label="Menu preferences">'+
    '<fieldset class="mode-selector"><legend>View prices</legend><label><input type="radio" name="price-mode" value="pickup" checked> DoorDash pickup</label>'+
    '<label><input type="radio" name="price-mode" value="delivery"> Delivery</label></fieldset>'+
    '<button id="favorites-only" type="button" class="menu-tool" aria-pressed="false">☆ My favorites (<span id="favorites-count">0</span>)</button>'+
    '<button id="print-menu" type="button" class="menu-tool">Print menu</button></div>'+
    '<label for="q" class="small" style="color:var(--mute);margin:0">Search dishes</label>'+
    '<input id="q" class="search" type="search" placeholder="Pizza, poutine, combo…" autocomplete="off">'+
    '<nav class="chips" aria-label="Menu categories">'+menuNav+'</nav>'+
    '<p id="visible-count" role="status" aria-live="polite"></p><p id="none" class="empty" hidden>No dishes match your search.</p>'+
    menuSections+'</section>';
  const menu=page("menu.html","/menu.html","Menu — "+S.brand,"Browse the Pizza Inntime menu: pickup and delivery catalogue prices.",menuBody);
  const locations=page("adresses.html","/adresses.html","Locations — "+S.brand,"Find Pizza Inntime restaurants in Montréal.",
    '<section class="wrap"><h1>Locations</h1><p>Call '+esc(S.phone)+' to confirm current opening hours before visiting. Store hours have not been reconfirmed by the owner.</p><div class="grid">'+cards+'</div>'+order+'</section>');
  const legal=page("mentions-legales.html","/mentions-legales.html","Legal information — "+S.brand,"Pizza Inntime legal and business information.",
    '<section class="wrap"><h1>Legal information</h1><p>This site presents '+esc(S.brand)+', a '+esc(S.publicName)+' brand.</p>'+
    '<p><strong>Legal entity:</strong> '+esc(S.legal.name)+' — NEQ '+esc(S.legal.neq)+'.<br><strong>Head office:</strong> '+esc(S.legal.hq)+'.</p>'+
    '<p>Prices are in CAD before tax. Ordering providers may charge additional fees.</p></section>');
  const notfound=page("404.html","/404.html","Page not found — "+S.brand,"Page not found.",
    '<section class="wrap"><h1>Page not found</h1><p><a href="/en/">Back to home</a> or <a href="/en/menu.html">see the menu</a>.</p></section>',{noindex:true});
  return {"en/index.html":home,"en/menu.html":menu,"en/adresses.html":locations,"en/mentions-legales.html":legal,"en/404.html":notfound};
}
