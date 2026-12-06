# Pizza Inntime — agent handoff, 2026-12-06

**Repository:** `takatakca/INNTIME.CA`, default branch `main` (public).

**Last verified baseline:** merge PR #2 SHA `c133fbaf5171525e88aea66b23497c6c96ab2e4f` and Actions [47653899823](https://github.com/takatakca/INNTIME.CA/actions/runs/47653899823) **success**. The previous report that GitHub Actions were blocked is obsolete.

**Completed task:** Improved `scripts/serve.mjs` with safe URL decoding and filesystem containment and added `scripts/smoke.mjs` with 11 HTTP requests to a Node server bound to `127.0.0.1`; updated `package.json` so `npm test` runs build, data checks and loopback smoke tests. Source SHA **`5c745623304ae1839df068b9929a85442746c1bc`**. [Actions 47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) completed with **success** and unchanged generated `site/`. This document and the other continuity files follow in a documentation-only commit; query the live `main` SHA and check its Actions.

**Files modified:** `scripts/serve.mjs`, `scripts/smoke.mjs`, `package.json`, `WORKLOG.md`, `docs/ETAT.md`, `AGENTS.md`, and all five continuity documents.

**Verification commands:** GitHub-hosted `npm test` (which performs `npm run build`, `npm run check`, `npm run smoke`); `git diff --exit-code -- site`. All green on the source SHA above. Read-only public `https://inntime.ca/` on 2026-12-06 still shows the cake WooCommerce shop, not Pizza Inntime. No external purchases, communications, checkout or deployment were made.

**Current task / blockers:** Real production publication is blocked by a competing claim from `takatakca/cake-concierge` on `inntime.ca`, unverified Coolify/Contabo host (ticket 16240531435), unknown WooCommerce backup/rollback and business decisions on hours/address/email/menu inconsistencies. Photos/EN/optional Uber Eats link remain pending. See `docs/ETAT.md`, `docs/TASK_QUEUE.md`.

**Required access/approval:** Matt's specific approval of the single target repository/domain and each outside operation; verified intended host, backup and rollback credentials through a secure channel (never store secrets in GitHub or Drive).

**Next exact action:** Verify the Actions result for the latest documentation SHA. Continue only internal safe enhancements. When domain choice, restored host, canonicals and owner approval are recorded, stage and verify the published source on the actual `inntime.ca` host; never treat isolated CI as a live deployment.

**Deployment:** **NOT PUBLISHED / NOT VERIFIED**. No DNS changes.
