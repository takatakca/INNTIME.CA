export function smtpVerification(nodemailer, config) {
  const {host,port,user,password,from,origin} = config;
  const url = new URL(origin);
  if (url.protocol !== "https:" || !host || !user || !password || !from || ![465,587].includes(Number(port))) throw new Error("invalid SMTP configuration");
  const transport = nodemailer.createTransport({host,port:Number(port),secure:Number(port)===465,requireTLS:true,auth:{user,pass:password},tls:{rejectUnauthorized:true,minVersion:"TLSv1.2"}});
  const messages = {fr:["Confirmez votre inscription","Confirmez votre adresse :"],en:["Confirm your registration","Confirm your email address:"],es:["Confirma tu registro","Confirma tu correo electrónico:"]};
  return async ({email,locale='fr',token,side,login=false}) => {
    const link = new URL(side?"/verify-email":(login?"/login/verify":"/verify"),url);
    link.searchParams.set("token",token);
    const [subject,body]=side?({fr:["Confirmez la rectification du courriel","Confirmez uniquement si vous avez demandé cette modification :"],en:["Confirm email correction","Confirm only if you requested this change:"],es:["Confirma la corrección del correo","Confirma solo si solicitaste este cambio:"]}[locale]):messages[locale];
    if(login){const loginText={fr:["Connexion à votre compte","Utilisez ce lien pour vous reconnecter :"],en:["Sign in to your account","Use this link to sign in again:"],es:["Accede a tu cuenta","Usa este enlace para volver a entrar:"]}[locale];await transport.sendMail({from,to:email,subject:loginText[0],text:loginText[1]+" "+link.href});return;}
    await transport.sendMail({from,to:email,subject,text:body+" "+link.href});
  };
}
