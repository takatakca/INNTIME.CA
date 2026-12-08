// Offline operator service only; never expose through public HTTP routes.
// Caller must authenticate operator and verify identity, legal retention and decision.
export async function resolvePrivacyRequest(pool,{requestId,decision,operator,locale,retentionCleared=false,identityVerified=false}){
 if(!identityVerified||typeof operator!=="string"||!operator.trim()||!["complete","reject"].includes(decision))throw Error("verified operator decision required");
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const {rows:[request]}=await client.query("SELECT id,customer_id,kind,resolved_at FROM inntime_privacy_requests WHERE id=$1 FOR UPDATE",[requestId]);
  if(!request||request.resolved_at)throw Error("pending request required");
  if(decision==="complete"){
   if(request.kind==="deletion"){
    if(!retentionCleared)throw Error("retention review required");
    await client.query("DELETE FROM inntime_customers WHERE id=$1",[request.customer_id]);
   }else if(request.kind==="rectification"){
    if(!["fr","en","es"].includes(locale))throw Error("verified locale required; email change needs separate verification");
    await client.query("UPDATE inntime_customers SET locale=$1 WHERE id=$2",[locale,request.customer_id]);
   }else if(request.kind==="withdrawal"){
    await client.query("DELETE FROM inntime_sessions WHERE customer_id=$1",[request.customer_id]);
    await client.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1",[request.customer_id]);
   }
  }
  if(request.kind!=="deletion"||decision!=="complete")await client.query("UPDATE inntime_privacy_requests SET resolved_at=now() WHERE id=$1",[requestId]);
  await client.query("COMMIT");
  return {kind:request.kind,decision};
 }catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
}
