(() => {
 const lang=document.documentElement.lang.slice(0,2);
 const words={fr:["Aide","Besoin d’aide ?","Appeler le restaurant","Fermer"],en:["Help","Need help?","Call the restaurant","Close"],es:["Ayuda","¿Necesitas ayuda?","Llamar al restaurante","Cerrar"]}[lang];
 if(!words)return;
 const wrap=document.createElement("aside");wrap.className="customer-help";
 const button=document.createElement("button");button.type="button";button.textContent=words[0];button.setAttribute("aria-expanded","false");
 const panel=document.createElement("div");panel.hidden=true;panel.id="customer-help-panel";button.setAttribute("aria-controls",panel.id);
 const title=document.createElement("p");title.textContent=words[1];const call=document.createElement("a");call.href="tel:+14509994999";call.textContent=words[2];panel.append(title,call);
 button.onclick=()=>{panel.hidden=!panel.hidden;button.setAttribute("aria-expanded",String(!panel.hidden));button.textContent=panel.hidden?words[0]:words[3];};
 wrap.append(panel,button);document.body.append(wrap);
})();
