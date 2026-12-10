export function privacyService(pool) {
 const kinds=new Set(['access','rectification','deletion','withdrawal']);
 return {
  async request(customerId,kind){
   if(!kinds.has(kind))throw new Error('invalid kind');
   const {rows:[row]}=await pool.query("INSERT INTO inntime_privacy_requests(customer_id,kind) VALUES ($1,$2) RETURNING id,kind,created_at",[customerId,kind]);
   return row;
  },
  async export(customerId){
   const {rows:[profile]}=await pool.query("SELECT email,locale,created_at,verified_at FROM inntime_customers WHERE id=$1",[customerId]);
   const {rows:requests}=await pool.query("SELECT id,kind,created_at,resolved_at FROM inntime_privacy_requests WHERE customer_id=$1 ORDER BY created_at",[customerId]);
   return {profile,requests};
  }
 };
}
