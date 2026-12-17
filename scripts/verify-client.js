const token=new URL(location.href).searchParams.get("token");
history.replaceState(null,"",location.pathname);
document.getElementById("confirm").onclick=async()=>{
 const button=document.getElementById("confirm");button.disabled=true;
 try{const r=await fetch((location.pathname==="/verify-email"?"/api/privacy/email/confirm":location.pathname==="/login/verify"?"/api/login/verify":"/api/verify"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token})});if(!r.ok)throw Error();document.getElementById("result").textContent="Confirmé / Confirmed / Confirmado";}catch{document.getElementById("result").textContent="Échec / Failed / Error";button.disabled=false;}
};

document.getElementById("confirm").disabled=!token;
