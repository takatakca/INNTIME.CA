import { randomBytes, createHash, createHmac } from "node:crypto";
const digest = value => createHash("sha256").update(value).digest();
export function customerSessions(pool, rateSecret) {
  if (typeof rateSecret !== "string" || rateSecret.length < 32) throw new Error("rate secret required");
  return {
    async allow(key, limit=5) {
      const hash=createHmac("sha256",rateSecret).update(key).digest();
      const {rows:[row]}=await pool.query("INSERT INTO inntime_rate_limits(key_hash,window_start,attempts) VALUES ($1,date_trunc('hour',now()),1) ON CONFLICT(key_hash,window_start) DO UPDATE SET attempts=inntime_rate_limits.attempts+1 RETURNING attempts",[hash]);
      return row.attempts<=limit;
    },
    async issue(customerId) {
      const token=randomBytes(32).toString("base64url");
      await pool.query("INSERT INTO inntime_sessions(token_hash,customer_id,expires_at) VALUES ($1,$2,now()+interval '7 days')",[digest(token),customerId]);
      return "__Host-inntime_session="+token+"; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=604800";
    },
    async identify(token) {
      if (typeof token!=="string" || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
      const {rows}=await pool.query("SELECT c.id,c.locale FROM inntime_sessions s JOIN inntime_customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL",[digest(token)]);
      return rows[0]??null;
    },
    async revoke(token) {
      if (typeof token==="string" && /^[A-Za-z0-9_-]{43}$/.test(token)) await pool.query("DELETE FROM inntime_sessions WHERE token_hash=$1",[digest(token)]);
      return "__Host-inntime_session=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0";
    }
  };
}
