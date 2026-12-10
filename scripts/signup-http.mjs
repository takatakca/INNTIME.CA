export function signupHttp({signup,sessions,origin,privacy,emailCorrection}) {
  const expectedOrigin=new URL(origin).origin;
  return async function handle(req,res) {
    const path=new URL(req.url,expectedOrigin).pathname;
    if((path==="/verify"||path==="/verify-email"||path==="/login/verify") && req.method==="GET"){
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"strict-origin","Content-Security-Policy":"default-src 'none'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});
      res.end('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Confirmation</title><main><h1>Confirmation / Confirmación</h1><button id="confirm" disabled>Confirmer / Confirm / Confirmar</button><p id="result" role="status"></p></main><script src="/assets/verify.js" defer></script></html>');
      return true;
    }
    if (!["/api/signup","/api/verify","/api/login","/api/login/verify","/api/session","/api/logout","/api/privacy/export","/api/privacy/request","/api/privacy/email/start","/api/privacy/email/confirm"].includes(path)) return false;
    const send=(status,data,headers={})=>{res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers});res.end(JSON.stringify(data));return true;};
    const token=(req.headers.cookie||"").split(";").map(x=>x.trim()).find(x=>x.startsWith("__Host-inntime_session="))?.split("=")[1];
    try {
      if (path==="/api/session" && req.method==="GET") return send(200,{registered:!!await sessions.identify(token)});
      if(path==="/api/privacy/export" && req.method==="GET"){
        const customer=await sessions.identify(token);
        if(!customer)return send(401,{error:"authentication required"});
        if(!privacy)return send(503,{error:"service unavailable"});
        return send(200,await privacy.export(customer.id));
      }
      if(req.method!=="POST") return send(405,{error:"method"});
      if(req.headers.origin!==expectedOrigin) return send(403,{error:"origin"});
      if(!String(req.headers["content-type"]||"").startsWith("application/json")) return send(415,{error:"content type"});
      if(!await sessions.allow("ip:"+req.socket.remoteAddress,30)) return send(429,{error:"rate limit"});
      let raw="";
      for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>4096)return send(413,{error:"size"});}
      let body;try{body=JSON.parse(raw);}catch{return send(400,{error:"invalid input"});}
      if(!body||typeof body!=="object")return send(400,{error:"invalid input"});
      if(path==="/api/signup"){
        if(typeof body.email!=="string"||body.email.length>254||!["fr","en","es"].includes(body.locale)||!/^\S+@\S+\.\S+$/.test(body.email.trim()))return send(400,{error:"invalid input"});
        if(!await sessions.allow("email:"+body.email.trim().toLowerCase(),5))return send(429,{error:"rate limit"});
        await signup.register(body.email,body.locale);
        return send(202,{accepted:true});
      }
      if(path==="/api/login"){
        if(typeof body.email!=="string"||!["fr","en","es"].includes(body.locale))return send(400,{error:"invalid input"});
        if(!await sessions.allow("login:"+body.email.trim().toLowerCase(),3))return send(429,{error:"rate limit"});
        await signup.requestLogin(body.email,body.locale);
        return send(202,{accepted:true});
      }
      if(path==="/api/login/verify"){
        const id=await signup.verifyLogin(body.token);
        if(!id)return send(400,{error:"invalid or expired token"});
        return send(200,{registered:true},{"Set-Cookie":await sessions.issue(id)});
      }
      if(path==="/api/verify"){
        const id=await signup.verify(body.token);
        if(!id)return send(400,{error:"invalid or expired token"});
        return send(200,{registered:true},{"Set-Cookie":await sessions.issue(id)});
      }
      if(path==="/api/privacy/email/start"){
        const customer=await sessions.identify(token);
        if(!customer)return send(401,{error:"authentication required"});
        if(!emailCorrection)return send(503,{error:"service unavailable"});
        if(typeof body.requestId!=="string"||typeof body.email!=="string")return send(400,{error:"invalid input"});
        if(!await sessions.allow("correction:"+customer.id,3))return send(429,{error:"rate limit"});
        await emailCorrection.start(customer.id,body.requestId,body.email);
        return send(202,{accepted:true});
      }
      if(path==="/api/privacy/email/confirm"){
        if(!emailCorrection)return send(503,{error:"service unavailable"});
        if(!await emailCorrection.confirm(body.token))return send(400,{error:"invalid or expired token"});
        return send(200,{confirmed:true});
      }
      if(path==="/api/privacy/request"){
        const customer=await sessions.identify(token);
        if(!customer)return send(401,{error:"authentication required"});
        if(!privacy)return send(503,{error:"service unavailable"});
        if(!["access","rectification","deletion","withdrawal"].includes(body.kind))return send(400,{error:"invalid kind"});
        return send(201,await privacy.request(customer.id,body.kind));
      }
      if(path==="/api/logout")return send(200,{registered:false},{"Set-Cookie":await sessions.revoke(token)});
      return send(405,{error:"method"});
    } catch {return send(503,{error:"service unavailable"});}
  };
}
