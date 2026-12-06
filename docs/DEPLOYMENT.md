# Pizza Inntime — release boundaries and verification

**Current verified state:** static built site stored under `site/`; no verified Pizza Inntime publication on `inntime.ca`. Public hostname presents the existing cake-delivery WooCommerce site. Another TAKATAK repository, `cake-concierge`, also targets this same hostname.

The repository CI tests source generation and local HTTP behavior; it does **not** deploy. [GitHub Actions 47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) passed on source SHA `5c745623`. Documentation follow-up may yield another SHA.

Before any real deployment: obtain a **separate item-specific YES** from Matt identifying the domain owner and approved target. Verify Coolify/Contabo health (historical support ticket 16240531435), current WooCommerce host, backup checksum/restore and tested rollback, canonical opening hours/postal code/email, merchant pricing and desired external ordering URLs. Do not overwrite the existing live storefront without this explicit release plan.

When authorization arrives, rerun `npm test` (build, 198/19 catalog rules, canonical checks, 11 localhost HTTP requests) and compare the committed `site/` output. Deploy only to the approved host and verify the **actual hostname** returns Pizza Inntime homepage/menu/addresses/legal/sitemap/assets and correct 404 behavior. Record the final SHA/host and owner approval in `docs/AGENT_HANDOFF.md`. Do not claim success from GitHub alone.

No domain changes, external purchases, provider orders or customer messages were executed during this work.
