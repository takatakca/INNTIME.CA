BEGIN;
CREATE TABLE IF NOT EXISTS inntime_mailbox_recovery (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 request_id uuid NOT NULL UNIQUE REFERENCES inntime_privacy_requests(id) ON DELETE CASCADE,
 new_email text NOT NULL CHECK(new_email=lower(btrim(new_email)) AND length(new_email)<=254),
 evidence_ref text NOT NULL CHECK(length(btrim(evidence_ref)) BETWEEN 8 AND 500),
 expires_at timestamptz NOT NULL DEFAULT now()+interval '24 hours',
 resolved_at timestamptz
);
CREATE TABLE IF NOT EXISTS inntime_mailbox_recovery_approvals (
 recovery_id uuid NOT NULL REFERENCES inntime_mailbox_recovery(id) ON DELETE CASCADE,
 operator_id uuid NOT NULL REFERENCES inntime_privacy_operators(id),
 approved_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(recovery_id,operator_id)
);
ALTER TABLE inntime_mailbox_recovery ENABLE ROW LEVEL SECURITY;
ALTER TABLE inntime_mailbox_recovery_approvals ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON inntime_mailbox_recovery,inntime_mailbox_recovery_approvals FROM PUBLIC;
COMMIT;
