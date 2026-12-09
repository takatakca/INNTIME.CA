(() => {
 const lang=document.documentElement.lang.slice(0,2);
 const t={
  fr:["Confidentialité","Exporter mes données","Accès","Rectification","Suppression","Retrait du consentement","Demande enregistrée","Service indisponible","Nouvelle adresse courriel","Envoyer les confirmations","Consultez les deux boîtes courriel pour confirmer."],
  en:["Privacy","Export my data","Access","Correction","Deletion","Withdraw consent","Request recorded","Service unavailable","New email address","Send confirmations","Check both email inboxes to confirm."],
  es:["Privacidad","Exportar mis datos","Acceso","Rectificación","Eliminación","Retirar consentimiento","Solicitud registrada","Servicio no disponible","Nueva dirección de correo","Enviar confirmaciones","Revisa ambas bandejas de correo para confirmar."]
 }[lang];
 if(!t)return;
 const section=document.createElement("section");section.className="wrap";section.hidden=true;
 const h=document.createElement("h2");h.textContent=t[0];section.append(h);
 const status=document.createElement("p");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 const button=(label,action)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=async()=>{b.disabled=true;try{await action();}catch{status.textContent=t[7];}finally{b.disabled=false;}};section.append(b);};
 button(t[1],async()=>{const r=await fetch("/api/privacy/export",{cache:"no-store",credentials:"same-origin"});if(!r.ok)throw Error();const url=URL.createObjectURL(new Blob([JSON.stringify(await r.json(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="privacy-export.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 ["access","rectification","deletion","withdrawal"].forEach((kind,i)=>button(t[i+2],async()=>{
  const r=await fetch("/api/privacy/request",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({kind})});
  if(!r.ok)throw Error();
  const request=await r.json();status.textContent=t[6];
  if(kind==="rectification"){
   const form=document.createElement("form");form.className="privacy-email-correction";
   const label=document.createElement("label");label.textContent=t[8];
   const input=document.createElement("input");input.type="email";input.required=true;input.maxLength=254;input.autocomplete="email";input.name="email";label.append(input);
   const submit=document.createElement("button");submit.type="submit";submit.textContent=t[9];form.append(label,submit);
   form.onsubmit=async event=>{event.preventDefault();submit.disabled=true;try{
    const sent=await fetch("/api/privacy/email/start",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({requestId:request.id,email:input.value})});
    if(!sent.ok)throw Error();status.textContent=t[10];form.remove();
   }catch{status.textContent=t[7];submit.disabled=false;}};
   section.append(form);
  }
 }));
 section.append(status);document.querySelector("main")?.append(section);
 fetch("/api/session",{cache:"no-store",credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(s=>{section.hidden=s?.registered!==true;}).catch(()=>{});
})();
