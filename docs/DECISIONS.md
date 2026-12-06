# Pizza Inntime — recorded decisions

- 2026-12-06: Continue **`takatakca/INNTIME.CA`** from merged PR #2, not `cake-concierge`; both are separate projects. The target `inntime.ca` is contested and must be explicitly assigned by Matt before deployment.
- 2026-12-06: GitHub Actions **not blocked** at exact merge SHA `c133fbaf`: run 47653899823 succeeded. No runner fix warranted by evidence.
- 2026-12-06: Strengthen only local source validation (HTTP serving, bad paths, committed build) without calling any production provider or making a checkout. Node static server is for local preview; its successful tests are not proof of live publication.
- 2026-12-06: Follow Matt's **per-item YES** rule for purchases, outside sends, production deployment and domain changes. Preserve the existing WooCommerce site until the backup/rollback and commercial migration decision are approved.
- 2026-12-06: Canonical business conflicts remain unresolved; keep the values from the current approved brief while awaiting owner confirmation, as recorded in `docs/ETAT.md`. Do not invent new hours, postcodes or mail.
