import {createHash} from "node:crypto";
const hash=t=>createHash("sha256").update(t).digest();
export async function requestMailboxRecovery(pool,{requestId,newEmail,evidenceRef}){
 if(typeof newEmail!=="string"||typeof evidenceRef!=="string")throw Error("evidence required");
 newEmail=newEmail.trim().toLowerCase();evidenceRef=evidenceRef.trim();
 if(newEmail.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)||evidenceRef.length<8||evidenceRef.length>500)throw Error("invalid recovery request");
 const {rows:[row]}=await pool.query("INSERT INTO inntime_mailbox_recovery(request_id,new_email,evidence_ref) SELECT r.id,$2,$3 FROM inntime_privacy_requests r JOIN inntime_customers c ON c.id=r.customer_id WHERE r.id=$1 AND r.kind='rectification' AND r.resolved_at IS NULL AND c.verified_at IS NOT NULL RETURNING id,expires_at",[requestId,newEmail,evidenceRef]);
 if(!row)throw Error("pending verified account correction required");return row;
}
export async function approveMailboxRecovery(pool,{recoveryId,operatorToken,retentionCleared=false}){
 if(typeof operatorToken!=="string"||!/^[A-Za-z0-9_-]{43}$/.test(operatorToken))throw Error("operator authentication required");
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const {rows:[operator]}=await client.query("SELECT id FROM inntime_privacy_operators WHERE credential_hash=$1 AND active=true FOR SHARE",[hash(operatorToken)]);
  if(!operator)throw Error("operator authentication failed");
  const {rows:[recovery]}=await client.query("SELECT m.id,m.request_id,m.new_email,m.expires_at,m.resolved_at,r.customer_id FROM inntime_mailbox_recovery m JOIN inntime_privacy_requests r ON r.id=m.request_id WHERE m.id=$1 FOR UPDATE",[recoveryId]);
  if(!recovery||recovery.resolved_at||new Date(recovery.expires_at)<=new Date())throw Error("active recovery required");
  await client.query("INSERT INTO inntime_mailbox_recovery_approvals(recovery_id,operator_id) VALUES ($1,$2)",[recoveryId,operator.id]);
  const {rows:[count]}=await client.query("SELECT count(*)::int AS n FROM inntime_mailbox_recovery_approvals WHERE recovery_id=$1",[recoveryId]);
  if(count.n<2){await client.query("COMMIT");return {approved:1,completed:false};}
  if(!retentionCleared)throw Error("retention review required");
  const {rows:[customer]}=await client.query("UPDATE inntime_customers SET email=$1,verified_at=now() WHERE id=$2 RETURNING id,email",[recovery.new_email,recovery.customer_id]);
  await client.query("DELETE FROM inntime_sessions WHERE customer_id=$1",[customer.id]);
  await client.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1",[customer.id]);
  await client.query("DELETE FROM inntime_email_corrections WHERE request_id=$1",[recovery.request_id]);
  await client.query("UPDATE inntime_privacy_requests SET resolved_at=now() WHERE id=$1",[recovery.request_id]);
  await client.query("UPDATE inntime_mailbox_recovery SET resolved_at=now() WHERE id=$1",[recoveryId]);
  await client.query("INSERT INTO inntime_privacy_decisions(request_id,operator_id,kind,decision) VALUES ($1,$2,'rectification','complete')",[recovery.request_id,operator.id]);
  await client.query("COMMIT");return {approved:2,completed:true,customer};
 }catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
}

// Dual-operator recovery is intentionally offline-only; never expose approval through customer HTTP routes.
