# Pizza Inntime — current verified project status

As checked on 2026-12-06: this is the **static Pizza Inntime site** in `takatakca/INNTIME.CA`, not the separate cake-concierge application.

- PR [#2](https://github.com/takatakca/INNTIME.CA/pull/2) merged; source of truth on main.
- Built site includes the homepage, 198 catalog records across 19 categories, locations, legal page, assets, sitemap, robots and a static 404 page. Catalog source is `data/menu.json`, company configuration in `data/site.json`.
- CI [47653899823](https://github.com/takatakca/INNTIME.CA/actions/runs/47653899823): passed on merge SHA `c133fbaf5171525e88aea66b23497c6c96ab2e4f`.
- Technical improvement source SHA `5c745623304ae1839df068b9929a85442746c1bc`: path-safe local preview server, 11 read-only loopback HTTP tests included in `npm test`; CI [47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) succeeded.
- **Production NOT verified / NOT published.** Read-only public `https://inntime.ca/` on 2026-12-06 shows the existing cakes WooCommerce storefront, not Pizza Inntime. Another repository `takatakca/cake-concierge` claims the same domain. No DNS/host/Coolify cutover.
- Pending commercial data and approvals are in `docs/ETAT.md`. No purchases/orders/emails/messages sent in this session.


## 2026-12-06 — site bilingue et fonctions de menu, état réellement vérifié

Fonctions ajoutées au code : affichage de deux prix déjà approuvés par article (ramassage/livraison), favoris anonymes locaux, recherche et impression, cinq pages anglaises tirées des mêmes 198 produits. Source 77f93d2c508a4a20949517121f49713dd5b8cf41 et 1b3c0a676d9eff0f89415e81522e6b707b83fc80.

Actions 47666086605 et 47666299019 : succès pour build, vérification 198 fiches, 16 contrôles HTTP locaux et concordance du dossier site. Ces contrôles ne prouvent PAS une publication LIVE.

LIVE : inntime.ca est encore une boutique WooCommerce de gâteaux ; cette application Pizza Inntime n'y est pas publiée. Hébergement Coolify/Contabo non vérifié et revendication du domaine concurrente. Aucune transaction ou communication externe.

Analyse compétitive documentée : docs/COMPETITIVE_AUDIT_2026-12-06.md. Textes produits en EN conservés dans la langue officielle du catalogue faute de traduction autorisée.

## Preuve de relève Drive — 2026-12-06

La note technique projet a été créée dans le dossier Google Drive Pizza Inntime et vérifiée : https://docs.google.com/document/d/1Hgc--ppO8g54Zjr04S0GwVY-YxslweU9RBESeIudogE/edit?usp=drivesdk. Le dossier conserve séparément COMPANY-INFORMATION v3 comme référence officielle. Le statut production reste non déployé.
