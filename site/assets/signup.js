(() => {
 const lang=document.documentElement.lang.slice(0,2);
 const t=({fr:["Inscription","Courriel","Confirmer","Fermer","Consultez votre courriel pour confirmer.","Service indisponible. Réessayez.","Confirmer mon courriel"],en:["Registration","Email","Submit","Close","Check your email to confirm.","Service unavailable. Try again.","Confirm my email"],es:["Registro","Correo electrónico","Enviar","Cerrar","Consulta tu correo para confirmar.","Servicio no disponible. Inténtalo de nuevo.","Confirmar mi correo"]})[lang]||["Inscription","Courriel","Confirmer","Fermer","Consultez votre courriel pour confirmer.","Service indisponible. Réessayez.","Confirmer mon courriel"];
 const post=async(path,data)=>{const r=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),credentials:"same-origin"});if(!r.ok)throw Error("request");return r.json();};
 const dialog=document.createElement("dialog");
 const title=document.createElement("h2");title.textContent=t[0];dialog.append(title);
 const form=document.createElement("form");const label=document.createElement("label");label.textContent=t[1];const email=document.createElement("input");email.type="email";email.required=true;email.maxLength=254;email.autocomplete="email";label.append(email);form.append(label);
 const submit=document.createElement("button");submit.textContent=t[2];form.append(submit);
 const close=document.createElement("button");close.type="button";close.textContent=t[3];close.onclick=()=>dialog.close();form.append(close);
 const status=document.createElement("p");status.setAttribute("role","status");form.append(status);dialog.append(form);document.body.append(dialog);
 form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{await post("/api/signup",{email:email.value,locale:lang});status.textContent=t[4];}catch{status.textContent=t[5];}finally{submit.disabled=false;}};
 fetch("/api/session",{cache:"no-store",credentials:"same-origin"}).then(r=>{if(!r.ok)throw Error("session");return r.json();}).then(s=>{if(s.registered===false)dialog.showModal();}).catch(()=>{});
})();
