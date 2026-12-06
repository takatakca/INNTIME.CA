# Pizza Inntime — agent continuation rules

- Source of truth: GitHub `takatakca/INNTIME.CA` / `main` + this repository's `docs/ETAT.md`. Read latest main commit, PRs, Issues, Actions, WORKLOG and `docs/AGENT_HANDOFF.md` before changing code. Do not repeat completed work.
- Claim the current task in `WORKLOG.md`, preserve other agents' changes, make non-destructive commits, update continuity docs before stopping.
- **Matt's rule, 2026-12-06:** no purchase, payment, order, email/SMS, other external send, or production deploy/DNS changes without specific approval for each action. Code pushes and read-only checks are not permission to transact.
- **LIVE only:** do not claim a successful release based on local Node or GitHub Actions tests. Actual `https://inntime.ca/` currently runs a different cakes WooCommerce storefront. Separately, private `takatakca/cake-concierge` also targets that hostname. A domain owner decision is needed.
- Never replace canonical company data based on conjecture. Hours NDG, postal code Hochelaga, email and links have unresolved owner questions in `docs/ETAT.md`.
- Do not expose secrets; the site is intentionally static with no credentials or production checkout service.
