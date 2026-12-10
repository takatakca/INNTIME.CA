BEGIN;
CREATE TABLE IF NOT EXISTS inntime_sessions (
  token_hash bytea PRIMARY KEY CHECK (octet_length(token_hash)=32),
  customer_id uuid NOT NULL REFERENCES inntime_customers(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS inntime_rate_limits (
  key_hash bytea NOT NULL,
  window_start timestamptz NOT NULL,
  attempts integer NOT NULL CHECK (attempts>0),
  PRIMARY KEY(key_hash,window_start)
);
ALTER TABLE inntime_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE inntime_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_sessions, inntime_rate_limits FROM PUBLIC;
COMMIT;
