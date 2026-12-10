import {randomBytes,createHash} from "node:crypto";
const hash=t=>createHash("sha256").update(t).digest();
// Pass the customer locale to both mailbox challenges; SMTP selects the matching language. The database integration test covers both old and new mailboxes.
export function emailCorrection(pool,sendChallenge){
 return {
  async start(customerId,requestId,newEmail){
   if(typeof newEmail!=="string")throw Error("invalid email");
   newEmail=newEmail.trim().toLowerCase();
   if(newEmail.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail))throw Error("invalid email");
   const oldToken=randomBytes(32).toString("base64url"),newToken=randomBytes(32).toString("base64url");
   const {rows:[row]}=await pool.query("INSERT INTO inntime_email_corrections(request_id,new_email,old_hash,new_hash,expires_at) SELECT r.id,$3,$4,$5,now()+interval '30 minutes' FROM inntime_privacy_requests r JOIN inntime_customers c ON c.id=r.customer_id WHERE r.id=$1 AND c.id=$2 AND c.verified_at IS NOT NULL AND r.kind='rectification' AND r.resolved_at IS NULL AND c.email<>$3 ON CONFLICT(request_id) DO UPDATE SET new_email=EXCLUDED.new_email,old_hash=EXCLUDED.old_hash,new_hash=EXCLUDED.new_hash,old_confirmed=false,new_confirmed=false,expires_at=EXCLUDED.expires_at WHERE inntime_email_corrections.expires_at<=now() RETURNING (SELECT email FROM inntime_customers WHERE id=$2) AS old_email, (SELECT locale FROM inntime_customers WHERE id=$2) AS locale",[requestId,customerId,newEmail,hash(oldToken),hash(newToken)]);
   if(!row)throw Error("pending correction required");
   await sendChallenge({email:row.old_email,token:oldToken,side:"old",locale:row.locale});
   await sendChallenge({email:newEmail,token:newToken,side:"new",locale:row.locale});
  },
  async confirm(token){
   if(typeof token!=="string"||!/^[A-Za-z0-9_-]{43}$/.test(token))return false;
   const {rowCount}=await pool.query("UPDATE inntime_email_corrections SET old_confirmed=old_confirmed OR old_hash=$1,new_confirmed=new_confirmed OR new_hash=$1 WHERE expires_at>now() AND ((old_hash=$1 AND NOT old_confirmed) OR (new_hash=$1 AND NOT new_confirmed))",[hash(token)]);
   return rowCount===1;
  }
 };
}
