(() => {
 const lang=document.documentElement.lang.slice(0,2);
 const t={fr:["Préférences de confidentialité","Autoriser les témoins facultatifs","Refuser les témoins facultatifs"],en:["Privacy preferences","Allow optional cookies","Reject optional cookies"],es:["Preferencias de privacidad","Permitir cookies opcionales","Rechazar cookies opcionales"]}[lang];
 if(!t)return;
 const key="inntime.optionalConsent.v1";
 let allowed=false;
 try{allowed=localStorage.getItem(key)==="granted";}catch{}
 const section=document.createElement("section");section.className="wrap";
 const heading=document.createElement("h2");heading.textContent=t[0];section.append(heading);
 const status=document.createElement("p");status.setAttribute("role","status");
 const apply=value=>{allowed=value;try{localStorage.setItem(key,value?"granted":"denied");}catch{}document.documentElement.dataset.optionalConsent=value?"granted":"denied";status.textContent=value?t[1]:t[2];};
 for(const [i,value] of [[1,true],[2,false]]){const b=document.createElement("button");b.type="button";b.textContent=t[i];b.onclick=()=>apply(value);section.append(b);}
 section.append(status);document.querySelector("main")?.append(section);
 document.documentElement.dataset.optionalConsent=allowed?"granted":"denied";
 status.textContent=allowed?t[1]:t[2];
})();
