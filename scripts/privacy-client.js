(() => {
 const lang=document.documentElement.lang.slice(0,2);
 const t={fr:["Confidentialité","Exporter mes données","Accès","Rectification","Suppression","Retrait du consentement","Demande enregistrée","Service indisponible"],en:["Privacy","Export my data","Access","Correction","Deletion","Withdraw consent","Request recorded","Service unavailable"],es:["Privacidad","Exportar mis datos","Acceso","Rectificación","Eliminación","Retirar consentimiento","Solicitud registrada","Servicio no disponible"]}[lang];
 if(!t)return;
 const section=document.createElement("section");section.className="wrap";section.hidden=true;
 const h=document.createElement("h2");h.textContent=t[0];section.append(h);
 const status=document.createElement("p");status.setAttribute("role","status");
 const button=(label,action)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=async()=>{b.disabled=true;try{await action();}catch{status.textContent=t[7];}finally{b.disabled=false;}};section.append(b);};
 button(t[1],async()=>{const r=await fetch("/api/privacy/export",{cache:"no-store"});if(!r.ok)throw Error();const url=URL.createObjectURL(new Blob([JSON.stringify(await r.json(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="privacy-export.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 ["access","rectification","deletion","withdrawal"].forEach((kind,i)=>button(t[i+2],async()=>{const r=await fetch("/api/privacy/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind})});if(!r.ok)throw Error();status.textContent=t[6];}));
 section.append(status);document.querySelector("main")?.append(section);
 fetch("/api/session",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(s=>{section.hidden=s?.registered!==true;}).catch(()=>{});
})();
