BEGIN;
CREATE TABLE IF NOT EXISTS inntime_privacy_operators (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 credential_hash bytea NOT NULL UNIQUE CHECK(octet_length(credential_hash)=32),
 active boolean NOT NULL DEFAULT true
);
CREATE TABLE IF NOT EXISTS inntime_privacy_decisions (
 request_id uuid PRIMARY KEY,
 operator_id uuid NOT NULL REFERENCES inntime_privacy_operators(id),
 kind text NOT NULL CHECK(kind IN ('access','rectification','deletion','withdrawal')),
 decision text NOT NULL CHECK(decision IN ('complete','reject')),
 decided_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE inntime_privacy_operators ENABLE ROW LEVEL SECURITY;
ALTER TABLE inntime_privacy_decisions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_privacy_operators,inntime_privacy_decisions FROM PUBLIC;
COMMIT;
