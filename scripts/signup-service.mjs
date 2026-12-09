import { randomBytes, createHash } from "node:crypto";
const hash = token => createHash("sha256").update(token).digest();
export function signupService(pool, sendVerification) {
  return {
    async register(email, locale) {
      if (typeof email !== "string" || typeof locale !== "string") throw new Error("invalid input");
      email = email.trim().toLowerCase();
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !["fr","en","es"].includes(locale)) throw new Error("invalid input");
      const token = randomBytes(32).toString("base64url");
      const client = await pool.connect();
      let pending = false;
      try {
        await client.query("BEGIN");
        const {rows:[customer]} = await client.query("INSERT INTO inntime_customers(email,locale) VALUES ($1,$2) ON CONFLICT(email) DO UPDATE SET email=EXCLUDED.email RETURNING id,verified_at",[email,locale]);
        if (!customer.verified_at) {
          await client.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1 AND consumed_at IS NULL",[customer.id]);
          await client.query("INSERT INTO inntime_signup_tokens(token_hash,customer_id,expires_at) VALUES ($1,$2,now()+interval '30 minutes')",[hash(token),customer.id]);
          pending = true;
        }
        await client.query("COMMIT");
      } catch(e) { await client.query("ROLLBACK"); throw e; }
      finally { client.release(); }
      if (pending) await sendVerification({email,locale,token});
      return {accepted:true};
    },
    async requestLogin(email,locale) {
      email=String(email||"").trim().toLowerCase();
      if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!["fr","en","es"].includes(locale))throw new Error("invalid input");
      const {rows:[customer]}=await pool.query("SELECT id,verified_at FROM inntime_customers WHERE email=$1",[email]);
      if(!customer?.verified_at)return {accepted:true};
      const token=randomBytes(32).toString("base64url");
      await pool.query("DELETE FROM inntime_signup_tokens WHERE customer_id=$1 AND consumed_at IS NULL",[customer.id]);
      await pool.query("INSERT INTO inntime_signup_tokens(token_hash,customer_id,expires_at) VALUES ($1,$2,now()+interval '30 minutes')",[hash(token),customer.id]);
      await sendVerification({email,locale,token,login:true});
      return {accepted:true};
    },
    async verifyLogin(token) {
      if(typeof token!=="string"||!/^[A-Za-z0-9_-]{43}$/.test(token))return null;
      const result=await pool.query("WITH used AS (UPDATE inntime_signup_tokens SET consumed_at=now() WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING customer_id) SELECT c.id FROM inntime_customers c JOIN used u ON u.customer_id=c.id WHERE c.verified_at IS NOT NULL",[hash(token)]);
      return result.rows[0]?.id??null;
    },
    async verify(token) {
      if (typeof token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
      const result = await pool.query("WITH used AS (UPDATE inntime_signup_tokens SET consumed_at=now() WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING customer_id) UPDATE inntime_customers SET verified_at=COALESCE(verified_at,now()) FROM used WHERE id=used.customer_id RETURNING id",[hash(token)]);
      return result.rows[0]?.id ?? null;
    }
  };
}
