import {createHash} from 'node:crypto';
// Offline operator service only; never expose through public HTTP routes.
// Caller must authenticate operator and verify identity, legal retention and decision.
export async function resolvePrivacyRequest(pool,{requestId,decision,operatorToken,locale,correctEmail=false,retentionCleared=false,identityVerified=false}){
 if(!identityVerified||typeof operatorToken!=="string"||!/^[A-Za-z0-9_-]{43}$/.test(operatorToken)||!["complete","reject"].includes(decision))throw Error("verified operator decision required");
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const {rows:[operator]}=await client.query("SELECT id FROM inntime_privacy_operators WHERE credential_hash=$1 AND active=true FOR SHARE",[createHash("sha256").update(operatorToken).digest()]);
  if(!operator)throw Error("operator authentication failed");
  const {rows:[request]}=await client.query("SELECT id,customer_id,kind,resolved_at FROM inntime_privacy_requests WHERE id=$1 FOR UPDATE",[requestId]);
  if(!request||request.resolved_at)throw Error("pending request required");
  if(decision==="complete"){
   if(request.kind==="deletion"){
    if(!retentionCleared)throw Error("retention review required");
    await client.query("DELETE FROM inntime_customers WHERE id=$1",[request.customer_id]);
   }else if(request.kind==="rectification"){
    if(correctEmail){
     if(!retentionCleared)throw Error("retention review required");
     const {rows:[challenge]}=await client.query("SELECT new_email FROM inntime_email_corrections WHERE request_id=$1 AND old_confirmed AND new_confirmed AND expires_at>now() FOR UPDATE",[request.id]);
     if(!challenge)throw Error("dual mailbox confirmation required");
     await client.query("UPDATE inntime_customers SET email=$1,verified_at=now() WHERE id=$2",[challenge.new_email,request.customer_id]);
     await client.query("DELETE FROM inntime_sessions WHERE customer_id=$1",[request.customer_id]);
     await client.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1",[request.customer_id]);
     await client.query("DELETE FROM inntime_email_corrections WHERE request_id=$1",[request.id]);
    }else{
     if(!["fr","en","es"].includes(locale))throw Error("verified locale required");
     await client.query("UPDATE inntime_customers SET locale=$1 WHERE id=$2",[locale,request.customer_id]);
    }
   }else if(request.kind==="withdrawal"){
    await client.query("DELETE FROM inntime_sessions WHERE customer_id=$1",[request.customer_id]);
    await client.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1",[request.customer_id]);
   }
  }
  if(request.kind!=="deletion"||decision!=="complete")await client.query("UPDATE inntime_privacy_requests SET resolved_at=now() WHERE id=$1",[requestId]);
  await client.query("INSERT INTO inntime_privacy_decisions(request_id,operator_id,kind,decision) VALUES ($1,$2,$3,$4)",[request.id,operator.id,request.kind,decision]);
  await client.query("COMMIT");
  return {kind:request.kind,decision};
 }catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
}
