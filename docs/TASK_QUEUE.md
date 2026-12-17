# Pizza Inntime — next verified work

## État actuel — 14 décembre 2026

| Priority | Actual state | Next authorized action |
| --- | --- | --- |
| P0 | **CODE CORRIGÉ — CI SUCCESS** | PR #3 exige maintenant un `PPP_TENANT_ID` explicite; trois tests couvrent absent/vide/valeur nettoyée; Clone CI 49298989241 SUCCESS. Ne pas choisir l'identifiant avant preuve du mapping réel. |
| P0 | **COPY CORRIGÉE — validation légale requise** | La page de confidentialité du clone identifie Pizza Inntime au lieu de MontrealHub; relecture juridique avant publication. |
| P0 | **NO-GO LIVE** | `inntime.ca` sert toujours la boutique WooCommerce de gâteaux. Identifier la cible Coolify et le conflit de routage avec `cake-concierge`; ne pas basculer le domaine. |
| P0 | **BLOQUÉ — sauvegarde/hébergement** | Obtenir preuve d'une sauvegarde WooCommerce propre à Inntime, checksum, restauration isolée et retour arrière; confirmer l'application/branche/ressource Coolify. |
| P0 | **BLOQUÉ — base/tenant** | Confirmer la cible PostgreSQL, version, rôle limité sans SUPERUSER/BYPASSRLS et mapping explicite du tenant; aucun secret dans les notes. |
| P0 | **BLOQUÉ — Clover** | Refaire le snapshot autorisé et certifier les associations parent/option/taxe des neuf fiches; aucune écriture marchande sans autorisation. |

Les lignes ci-dessous sont le registre historique des tâches antérieures; les statuts ci-dessus prévalent pour la reprise du 14 décembre.

| Priority | Actual state | Next authorized action |
| --- | --- | --- |
| P0 | **COMPLETE** | Merge PR #2 verified at `c133fbaf`, Actions 47653899823 success |
| P0 | **COMPLETE** | Local HTTP server/path checks and 11 end-to-end loopback checks passed on `5c745623`, Actions 47661274693 success |
| P0 | **BLOCKED (Matt)** | Resolve `inntime.ca` owner and product conflict with `takatakca/cake-concierge` before any publication; maintain WooCommerce rollback plan |
| P0 | **BLOCKED (hosting)** | Verify actual Coolify/Contabo deployment target and recovery for ticket 16240531435; do not assume server works |
| P0 | **BLOCKED (business decisions)** | NDG hours, Hochelaga postal code, brand email, three questionable price entries and 198/199 catalog discrepancy: see `docs/ETAT.md` |
| P1 | Incomplete | Approved Canva images, optional English language pages and any approved Uber Eats URL; never invent assets, links or prices |
| P0 | Awaiting owner approval | Only after owner decides each external operation: backup + restore proof, verified live upload and HTTP 200/404/sitemap assets on correct domain |


## 2026-12-06 — après améliorations sans achats

- COMPLETE (code et CI) : sélection prix ramassage/livraison + favoris conservés sur appareil + recherche + impression ; source 77f93d2c508a4a20949517121f49713dd5b8cf41, Actions 47666086605 OK.

- COMPLETE (code et CI) : pages anglaises accueil/menu/adresses/mentions/404, navigation et sitemap ; source 1b3c0a676d9eff0f89415e81522e6b707b83fc80, Actions 47666299019 OK.

- BLOQUÉ propriétaire : choix explicite du dépôt et de la marque pour inntime.ca (Pizza Inntime vs cake-concierge), hébergement réellement autorisé, sauvegarde/retour arrière de WooCommerce, approbation de chaque action LIVE.

- BLOQUÉ propriétaire : heures NDG, code postal Hochelaga, courriel de marque, trois prix exceptionnels, nombre annoncé 199 vs 198, liens réels par succursale Clover/DoorDash et droits sur images Canva.

- NON INSTALLÉ (vraies intégrations commerciales requises) : compte client, réachat, portefeuille de coupons, fidélité, suivi de commande et données allergènes; ne pas afficher des boutons fictifs.

- Contrôles du prochain agent : vérifier dernier commit et CI; compléter uniquement ce qui ne dépend pas des décisions ci-dessus; ne pas déployer sans oui de Matt par item.
