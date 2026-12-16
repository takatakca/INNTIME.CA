# Pizza Inntime (INN TIME)

**Pizza Inntime (INN TIME)** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément | Information |
|---|---|
| Marque | Pizza Inntime (INN TIME) |
| Domaine | inntime.ca |
| Courriel de marque | inntime.ca@gmail.com *(à confirmer)* |
| Téléphone | +1 450-999-4999 |
| Heures | 11:00 – 23:00, tous les jours |
| NDG | 6280 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Hochelaga | 3583 rue Sainte-Catherine E, Montréal QC H1W 3E4 |
| Nom public | Groupe TAKATAK |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Implémentation canonique

La décision de Matt du 10 décembre 2026 désigne le clone situé dans `clone-pppmtl/` comme l'implémentation canonique de Pizza Inntime. Il est suivi dans la [PR #3](https://github.com/takatakca/INNTIME.CA/pull/3), branche `claude/build-inntime-site`, et utilise TanStack Start, Clover et PostgreSQL pour une seule marque.

Le site statique historique généré dans `site/` à la racine du dépôt est conservé comme archive; ce n'est pas la cible de publication. Les commandes racine `npm test` et `npm run serve` valident/prévisualisent cette archive, pas l'application canonique. Pour l'application, consulter `clone-pppmtl/package.json` et les instructions du dossier.

## État de publication — 14 décembre 2026

**NON LIVE.** La vérification publique de `https://inntime.ca/` du 14 décembre affiche encore « Cakes 1hr Delivery 7 days a week », des produits de gâteau et un panier WooCommerce, pas le site Pizza Inntime. Matt a approuvé `inntime.ca` pour Pizza Inntime le 10 décembre, mais le dépôt séparé `takatakca/cake-concierge` revendique aussi ce domaine. Ne pas remplacer la boutique existante tant que la cible Coolify/Contabo, la sauvegarde WooCommerce restaurable, le retour arrière et la séparation opérationnelle du déploiement concurrent ne sont pas prouvés.

## Garde-fou de base de données

`PPP_TENANT_ID` est maintenant obligatoire dans le candidat PR #3. Aucun tenant par défaut n'est sélectionné. Le mapping restaurant/tenant et le rôle PostgreSQL limité doivent être vérifiés par un opérateur autorisé avant toute opération persistante en production. Ne jamais inscrire de secret dans GitHub ou Drive.

## État et prochaines étapes

Voir [docs/CLONE_ETAT.md](docs/CLONE_ETAT.md), [docs/AGENT_HANDOFF.md](docs/AGENT_HANDOFF.md), [docs/TASK_QUEUE.md](docs/TASK_QUEUE.md) et [docs/CLOVER_ECART_2026-12-10.md](docs/CLOVER_ECART_2026-12-10.md). Les validations CI et PostgreSQL isolées ne prouvent ni la connexion à la base de production, ni la disponibilité des articles Clover, ni la publication sur le domaine.

