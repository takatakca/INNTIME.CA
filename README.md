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

## Site web

Site statique (aucune dépendance, ni WordPress, ni MongoDB) : `npm test` construit `site/` et vérifie les données canoniques et les règles de prix ; `npm run serve` ouvre un aperçu local. Données : `data/site.json` (entreprise) et `data/menu.json` (catalogue maître v3). État, blocages et décisions en attente : [docs/ETAT.md](docs/ETAT.md). Déploiement : bloqué (Coolify, ticket Contabo 16240531435).


## Bilinguisme et préférences du menu (code vérifié, pas publié)

Le générateur crée FR et EN avec le même catalogue maître, des vues de prix ramassage/livraison, des favoris sur l'appareil et un menu imprimable. Les noms et descriptions des produits en anglais conservent le texte source tant que leur traduction officielle n'a pas été autorisée.

Voir docs/COMPETITIVE_AUDIT_2026-12-06.md pour la comparaison d'un seul concurrent Pizza Pizza. Actions 47666086605 et 47666299019 ont réussi, mais le domaine public inntime.ca affiche toujours la boutique WooCommerce de gâteaux et ne doit pas être remplacé sans décision de Matt.
