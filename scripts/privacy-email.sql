BEGIN;
CREATE TABLE IF NOT EXISTS inntime_email_corrections (
 request_id uuid PRIMARY KEY REFERENCES inntime_privacy_requests(id) ON DELETE CASCADE,
 new_email text NOT NULL CHECK(new_email=lower(btrim(new_email)) AND length(new_email)<=254),
 old_hash bytea NOT NULL CHECK(octet_length(old_hash)=32),
 new_hash bytea NOT NULL CHECK(octet_length(new_hash)=32),
 old_confirmed boolean NOT NULL DEFAULT false,
 new_confirmed boolean NOT NULL DEFAULT false,
 expires_at timestamptz NOT NULL
);
ALTER TABLE inntime_email_corrections ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_email_corrections FROM PUBLIC;
COMMIT;
