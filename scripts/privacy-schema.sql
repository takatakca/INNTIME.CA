BEGIN;
CREATE TABLE IF NOT EXISTS inntime_privacy_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 customer_id uuid NOT NULL REFERENCES inntime_customers(id) ON DELETE CASCADE,
 kind text NOT NULL CHECK(kind IN ('access','rectification','deletion','withdrawal')),
 created_at timestamptz NOT NULL DEFAULT now(),
 resolved_at timestamptz
);
ALTER TABLE inntime_privacy_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_privacy_requests FROM PUBLIC;
COMMIT;
