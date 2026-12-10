export function spanishPages(S,M){
  const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const slug=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const cash=x=>x.toFixed(2).replace(".",",")+"\u00a0$";
  const host=S.url.replace(/\/$/,"");
  const phone="tel:"+S.phone.replace(/[^+\d]/g,"");
  const adr=x=>x.street+", "+x.city+" "+x.region+" "+x.postal;
  const links=[
    ["Inicio","/es/"],["Menú","/es/menu.html"],["Ubicaciones","/es/adresses.html"]
  ];
  const order='<p>'+S.orderLinks.map(x=>'<a class="btn" href="'+esc(x.url)+'" rel="noopener noreferrer" target="_blank">'+esc(x.url.includes('doordash.com')?'Pedir en DoorDash':'Pedir en línea')+'</a>').join("")+
    '<a class="btn btn-alt" href="'+phone+'">Llamar al '+esc(S.phone)+'</a></p>';
  const cards=S.locations.map(x=>'<div class="card"><h2>'+esc(x.name)+'</h2><address>'+esc(x.street)+'<br>'+esc(x.city)+' '+esc(x.region)+' '+esc(x.postal)+'</address><p><a href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(adr(x))+'" rel="noopener noreferrer" target="_blank">Cómo llegar</a></p></div>').join("");
  function page(file,fr,title,desc,body,options={}){
    const enPath="/es/"+(file==="index.html"?"":file);
    const canonical=host+enPath;
    const nav=links.map(([label,href])=>'<a href="'+href+'"'+(href===enPath?' aria-current="page"':'')+'>'+label+'</a>').join("");
    const alt=options.noindex?'<meta name="robots" content="noindex">':
      '<link rel="canonical" href="'+esc(canonical)+'"><link rel="alternate" hreflang="fr-CA" href="'+esc(host+fr)+'"><link rel="alternate" hreflang="es-CA" href="'+esc(canonical)+'">';
    return '<!doctype html>\n<html lang="es-CA">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'">'+alt+
      '<meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:locale" content="es_CA">'+
      '<meta name="theme-color" content="#b3141b"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/style.css"></head>\n'+
      '<body><a class="skip" href="#main">Ir al contenido</a><header class="top"><a class="brand" href="/es/" aria-label="'+esc(S.brand)+' inicio"><span class="brand-mark" aria-hidden="true">IT</span><span>'+esc(S.brandShort)+'</span></a>'+
      '<nav aria-label="Navegación principal">'+nav+'<a href="'+esc(fr)+'" lang="fr">Français</a></nav><a class="btn btn-sm" href="'+phone+'">'+esc(S.phone)+'</a></header>\n'+
      '<main id="main">'+body+'</main>\n<footer class="foot"><div class="foot-grid">'+
      '<div><strong>'+esc(S.brand)+'</strong><p>Restaurante de '+esc(S.publicName)+'.</p><p><a href="'+phone+'">'+esc(S.phone)+'</a></p></div>'+
      '<div><strong>Nuestras ubicaciones</strong>'+S.locations.map(x=>'<p>'+esc(x.name)+' — '+esc(adr(x))+'</p>').join("")+'</div>'+
      '<div><strong>Enlaces</strong><p><a href="/es/menu.html">Menú</a></p><p><a href="/es/adresses.html">Ubicaciones</a></p><p><a href="/es/mentions-legales.html">Aviso legal</a></p></div>'+
      '</div><p class="small">© '+new Date().getFullYear()+' '+esc(S.publicName)+'. Precios en CAD antes de impuestos.</p></footer>'+
      (file==="menu.html"?'<script src="/assets/menu.js" defer></script>':"")+'</body>\n</html>\n';
  }
  const inicio=page("index.html","/",S.brand+" — Pizza, poutine y combos en Montreal",
    "Menú oficial, ubicaciones, recogida y entrega.",
    '<section class="hero"><div><span class="tag">Marca de '+esc(S.publicName)+'</span><h1>'+esc(S.brand)+' — Pizza, poutine y combos en Montreal</h1>'+
    '<p>Consulta el menú oficial y los precios de recogida y entrega. Los pedidos se realizan en las plataformas enlazadas.</p>'+order+'</div></section>'+
    '<section class="wrap"><h2>Explorar el menú</h2><p>'+M.categories.reduce((n,c)=>n+c.items.length,0)+' platos en '+M.categories.length+' categorías. Busca, compara precios y guarda favoritos en tu dispositivo.</p>'+
    '<p><a class="btn" href="/es/menu.html">Ver el menú</a></p><h2>Nuestras ubicaciones en Montreal</h2><div class="grid">'+cards+'</div></section>');
  const menuSections=M.categories.map(cat=>
    '<section id="'+slug(cat.name)+'" data-cat><h2>'+esc(cat.name)+'</h2>'+
    cat.items.map((i,index)=>
      '<article class="item" data-item-key="'+slug(cat.name)+'-'+(index+1)+'">'+
      '<div class="item-info"><h3>'+esc(i.name)+'</h3>'+(i.description?'<p>'+esc(i.description)+'</p>':"")+
      (i.formats?'<p class="fmt">Formatos (base / recogida DoorDash / entrega): '+esc(i.formats)+'</p>':"")+'</div>'+
      '<div class="item-actions"><button type="button" class="favorite-toggle" aria-pressed="false" aria-label="Guardar '+esc(i.name)+' como favorito" title="Añadir a favoritos">☆</button>'+
      '<div class="price">'+(i.formats?'<span>desde</span>':"")+
      '<b class="price-pickup">'+cash(i.pickup)+'</b><b class="price-delivery" hidden>'+cash(i.delivery)+'</b>'+
      '<span class="price-pickup-caption">Recogida DoorDash</span><span class="price-delivery-caption" hidden>entrega — antes de cargos</span></div></div></article>'
    ).join("")+'</section>'
  ).join("\n");
  const menuNav=M.categories.map(cat=>'<a href="#'+slug(cat.name)+'">'+esc(cat.name)+'</a>').join("");
  const menuBody='<section class="wrap"><h1>Menú</h1>'+
    '<p class="note">Precios del catálogo en CAD antes de impuestos y cargos. Compara recogida y entrega. Cada plataforma confirma los precios y la disponibilidad. Los nombres y descripciones conservan el texto del catálogo oficial.</p>'+
    order+'<div class="menu-tools" aria-label="Preferencias del menú">'+
    '<fieldset class="mode-selector"><legend>Ver precios</legend><label><input type="radio" name="price-mode" value="pickup" checked> Recogida DoorDash</label>'+
    '<label><input type="radio" name="price-mode" value="delivery"> Entrega</label></fieldset>'+
    '<button id="favorites-only" type="button" class="menu-tool" aria-pressed="false">☆ Mis favoritos (<span id="favorites-count">0</span>)</button>'+
    '<button id="print-menu" type="button" class="menu-tool">Imprimir menú</button></div>'+
    '<label for="q" class="small" style="color:var(--mute);margin:0">Buscar platos</label>'+
    '<input id="q" class="search" type="search" placeholder="Pizza, poutine, combo…" autocomplete="off">'+
    '<nav class="chips" aria-label="Categorías del menú">'+menuNav+'</nav>'+
    '<p id="visible-count" role="status" aria-live="polite"></p><p id="none" class="empty" hidden>No hay platos que coincidan.</p>'+
    menuSections+'</section>';
  const menu=page("menu.html","/menu.html","Menú — "+S.brand,"Consulta los precios de recogida y entrega.",menuBody);
  const locations=page("adresses.html","/adresses.html","Ubicaciones — "+S.brand,"Encuentra Pizza Inntime en Montreal.",
    '<section class="wrap"><h1>Ubicaciones</h1><p>Llamar al '+esc(S.phone)+' para confirmar el horario antes de visitar.</p><div class="grid">'+cards+'</div>'+order+'</section>');
  const legal=page("mentions-legales.html","/mentions-legales.html","Información legal — "+S.brand,"Información legal y comercial.",
    '<section class="wrap"><h1>Información legal</h1><p>Este sitio presenta '+esc(S.brand)+', una marca de '+esc(S.publicName)+'.</p>'+
    '<p><strong>Entidad jurídica:</strong> '+esc(S.legal.name)+' — NEQ '+esc(S.legal.neq)+'.<br><strong>Sede:</strong> '+esc(S.legal.hq)+'.</p>'+
    '<p>Precios en CAD antes de impuestos. Las plataformas pueden cobrar cargos adicionales.</p></section>');
  const notfound=page("404.html","/404.html","Página no encontrada — "+S.brand,"Página no encontrada.",
    '<section class="wrap"><h1>Página no encontrada</h1><p><a href="/es/">Volver al inicio</a> o <a href="/es/menu.html">ver el menú</a>.</p></section>',{noindex:true});
  return {"es/index.html":inicio,"es/menu.html":menu,"es/adresses.html":locations,"es/mentions-legales.html":legal,"es/404.html":notfound};
}
