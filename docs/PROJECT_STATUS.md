# Pizza Inntime — current verified project status

As checked on 2026-12-06: this is the **static Pizza Inntime site** in `takatakca/INNTIME.CA`, not the separate cake-concierge application.

- PR [#2](https://github.com/takatakca/INNTIME.CA/pull/2) merged; source of truth on main.
- Built site includes the homepage, 198 catalog records across 19 categories, locations, legal page, assets, sitemap, robots and a static 404 page. Catalog source is `data/menu.json`, company configuration in `data/site.json`.
- CI [47653899823](https://github.com/takatakca/INNTIME.CA/actions/runs/47653899823): passed on merge SHA `c133fbaf5171525e88aea66b23497c6c96ab2e4f`.
- Technical improvement source SHA `5c745623304ae1839df068b9929a85442746c1bc`: path-safe local preview server, 11 read-only loopback HTTP tests included in `npm test`; CI [47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) succeeded.
- **Production NOT verified / NOT published.** Read-only public `https://inntime.ca/` on 2026-12-06 shows the existing cakes WooCommerce storefront, not Pizza Inntime. Another repository `takatakca/cake-concierge` claims the same domain. No DNS/host/Coolify cutover.
- Pending commercial data and approvals are in `docs/ETAT.md`. No purchases/orders/emails/messages sent in this session.
