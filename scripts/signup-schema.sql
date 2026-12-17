BEGIN;
CREATE TABLE IF NOT EXISTS inntime_customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(btrim(email)) AND length(email) <= 254),
  locale text NOT NULL CHECK (locale IN ('fr','en','es')),
  created_at timestamptz NOT NULL DEFAULT now(),
  verified_at timestamptz
);
CREATE TABLE IF NOT EXISTS inntime_signup_tokens (
  token_hash bytea PRIMARY KEY CHECK (octet_length(token_hash)=32),
  customer_id uuid NOT NULL REFERENCES inntime_customers(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz
);
ALTER TABLE inntime_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE inntime_signup_tokens ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_customers, inntime_signup_tokens FROM PUBLIC;
COMMIT;
