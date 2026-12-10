# Écart Clover / catalogue v3 / menu du clone — Pizza Inntime

Vérifié le 2026-12-10 par comparaison des noms normalisés (minuscules, sans accents, ponctuation neutralisée).
Ne pas confondre : un même article peut apparaître sous deux noms (variante de nom/taille) — ces cas sont
signalés comme variantes, pas comme articles manquants.

## Sources

- Catalogue v3 : `data/menu.json` (branche `main`) — 198 fiches, 19 catégories, source « Catalogue produits maitre v3 (2026-10-23) ».
- Registre Clover : `clone-pppmtl/src/data/clover/inventory.snapshot.json` (branche PR #3) — snapshot `clover-api` du **2026-10-29** — 178 articles, 18 catégories. Un registre Clover plus récent peut différer ; ce snapshot est la source du dépôt.
- Menu du clone : `clone-pppmtl/src/data/catalog.generated.ts` (branche PR #3) — généré depuis le menu de commande PPP NDG publié — 167 articles.

## Résumé

| Comparaison | Communs | Dans v3, absents de l'autre | Dont hors variantes de nom/taille |
|---|---|---|---|
| v3 (198) vs Clover (178) | 168 | 30 | 14 |
| v3 (198) vs clone (167) | 145 | 53 | 25 |
| Clover (178) vs clone (167) | — | 10 articles Clover absents de v3 (dont 8 sous-marins sans taille) | — |

**Lecture pour Matt :** le menu du clone n'est PAS complet aujourd'hui — 25 articles du catalogue v3
manquent au menu du clone (hors variantes de nom/taille). Le registre Clover lui-même ne porte pas
14 de ces fiches : il faudra les ajouter dans Clover ou les servir comme articles de catalogue.
Les 16 « sous-marins 7"/14" » absents de Clover ne sont pas des articles manquants : Clover porte les
8 sous-marins sans taille ; c'est un écart de nommage/tailles, pas de fond.

## A. Catalogue v3 vs registre Clover (30 fiches absentes de Clover)

Comparaison catalogue v3 (198 fiches, data/menu.json, main)
vs registre Clover (snapshot clover-api 2026-10-29, clone-pppmtl/src/data/clover/inventory.snapshot.json)
V3: 198 fiches | Clover: 178 articles | Communs: 168

Dans v3 mais ABSENTS de Clover (30):
- Brochette de Porc (Pita / Wrap / Assiette)
- Brochette de Poulet (Pita / Wrap / Assiette)
- Cheesecake entier — au choix (Desserts)
- Extra garniture — salades (EXTRA)
- Extra pizza — Fromage (EXTRA)
- Extra pizza — Garniture (EXTRA)
- Extra pizza — Viande (EXTRA)
- Extra sauce — burgers (EXTRA)
- Gâteau entier — au choix (Desserts)
- Promo — Repas familial (emporter seulement) (Menu promotionnel)
- Promo — Super familial (emporter seulement) (Menu promotionnel)
- Promo — Une pizza large 14" (emporter seulement) (Menu promotionnel)
- Sauce extra (EXTRA)
- Sous-marin Gyros — 14" (Sous-Marins)
- Sous-marin Gyros — 7" (Sous-Marins)
- Sous-marin Pepperoni — 14" (Sous-Marins)
- Sous-marin Pepperoni — 7" (Sous-Marins)
- Sous-marin Poulet — 14" (Sous-Marins)
- Sous-marin Poulet — 7" (Sous-Marins)
- Sous-marin Shawarma — 14" (Sous-Marins)
- Sous-marin Shawarma — 7" (Sous-Marins)
- Sous-marin Shish Taouk — 14" (Sous-Marins)
- Sous-marin Shish Taouk — 7" (Sous-Marins)
- Sous-marin Steak — 14" (Sous-Marins)
- Sous-marin Steak — 7" (Sous-Marins)
- Sous-marin Tacos — 14" (Sous-Marins)
- Sous-marin Tacos — 7" (Sous-Marins)
- Sous-marin Végétarienne — 14" (Sous-Marins)
- Sous-marin Végétarienne — 7" (Sous-Marins)
- Substitution — petite poutine (EXTRA)

Dans Clover mais ABSENTS de v3 (10):
- Cheesecake CHOCOLAT CHIPS (Desserts, dispo=False, prix=825)
- CLEAN WATER (EXTRA, dispo=False, prix=42)
- Sous-marin Gyros (Sous-Marins, dispo=True, prix=935)
- Sous-marin Pepperoni (Sous-Marins, dispo=True, prix=900)
- Sous-marin Poulet (Sous-Marins, dispo=True, prix=935)
- Sous-marin Shawarma (Sous-Marins, dispo=True, prix=950)
- Sous-marin Shish Taouk (Sous-Marins, dispo=True, prix=950)
- Sous-marin Steak (Sous-Marins, dispo=True, prix=935)
- Sous-marin Tacos (Sous-Marins, dispo=True, prix=935)
- Sous-marin Végétarienne (Sous-Marins, dispo=True, prix=900)

Clover indisponibles (2):
- CLEAN WATER (EXTRA)
- Cheesecake CHOCOLAT CHIPS (Desserts)


## B. Catalogue v3 vs menu du clone (53 fiches absentes du clone)

Clone (catalog.generated.ts): 167 articles | v3: 198 fiches | Communs: 145

Dans v3 mais ABSENTS du clone (53):
- (1) AIL DE POULET (EXTRA)
- 10 MCX + Frites + Sauce + Pepsi (CROQ. OU AIL) (Ailes de Poulet ou Croquettes)
- 15 MCX + 2 frites + 3 sauces + 2 salades de chou + 4 Pepsi (P. FRITS) (Poulet frit)
- 15 MCX + Frites + 2 Sauces + Pepsi (CROQ. OU AIL) (Ailes de Poulet ou Croquettes)
- 25 MCX + Frites + 3 Sauces + 2 Pepsi (CROQ. OU AIL) (Ailes de Poulet ou Croquettes)
- 2x Pizza Large 14" (Double 2x Pizza)
- 2x Pizza Moyenne 12" (Double 2x Pizza)
- 2x Pizza Petite 10" (Double 2x Pizza)
- 3 MCX + frites + sauce + salade de chou + Pepsi (P. FRITS) (Poulet frit)
- 4 MCX + frites + sauce + salade de chou + Pepsi (P. FRITS) (Poulet frit)
- 6 MCX + Frites + Sauce + Pepsi (CROQ. OU AIL) (Ailes de Poulet ou Croquettes)
- 9 MCX + frites + 2 sauces + 2 salades de chou + 3 Pepsi (P. FRITS) (Poulet frit)
- Bol Choix du Chef — Salade César (Bol Choix du Chef)
- Bol Choix du Chef — Salade grecque (Bol Choix du Chef)
- Bol Choix du Chef — Salade régulière (Bol Choix du Chef)
- Brochette de Porc (Pita / Wrap / Assiette)
- Brochette de Poulet (Pita / Wrap / Assiette)
- Cheesecake entier — au choix (Desserts)
- Combo #3 — Pizza Moyenne + 4 Pilons Frit + salade et sauce + frite + 4 canettes de Pepsi (Promo Pizza)
- Combo #4 — Pizza Large + 5 Pilons Frit + salade et sauce + frite + 4 canettes de Pepsi (Promo Pizza)
- Combo A — Pizza Petite 10" + petite poutine (Promo Pizza)
- Combo B — Pizza Moyenne 12" + moyenne poutine (Promo Pizza)
- Combo C — Pizza Large 14" + grande poutine (Promo Pizza)
- Extra garniture — salades (EXTRA)
- Extra pizza — Fromage (EXTRA)
- Extra pizza — Garniture (EXTRA)
- Extra pizza — Viande (EXTRA)
- Extra sauce — burgers (EXTRA)
- Gâteau entier — au choix (Desserts)
- Promo — Repas familial (emporter seulement) (Menu promotionnel)
- Promo — Super familial (emporter seulement) (Menu promotionnel)
- Promo — Une pizza large 14" (emporter seulement) (Menu promotionnel)
- SALADE DE CHOUX (EXTRA)
- Sauce extra (EXTRA)
- Sous-marin Gyros — 14" (Sous-Marins)
- Sous-marin Gyros — 7" (Sous-Marins)
- Sous-marin Pepperoni — 14" (Sous-Marins)
- Sous-marin Pepperoni — 7" (Sous-Marins)
- Sous-marin Poulet — 14" (Sous-Marins)
- Sous-marin Poulet — 7" (Sous-Marins)
- Sous-marin Shawarma — 14" (Sous-Marins)
- Sous-marin Shawarma — 7" (Sous-Marins)
- Sous-marin Shish Taouk — 14" (Sous-Marins)
- Sous-marin Shish Taouk — 7" (Sous-Marins)
- Sous-marin Steak — 14" (Sous-Marins)
- Sous-marin Steak — 7" (Sous-Marins)
- Sous-marin Tacos — 14" (Sous-Marins)
- Sous-marin Tacos — 7" (Sous-Marins)
- Sous-marin Végétarienne — 14" (Sous-Marins)
- Sous-marin Végétarienne — 7" (Sous-Marins)
- Substitution — petite poutine (EXTRA)
- Tacos Boeuf (Viande Hache) (Mexicain)
- Tacos Haricots Noir (Mexicain)

Dans le clone mais ABSENTS de v3 (22):
- (1) AILE DE POULET
- 10 MCX + Frites + Sauce + Pepsi
- 15 MCX + 2 frites + 3 sauces + 2 salades de chou + 4 Pepsi
- 15 MCX + Frites + 2 Sauces + Pepsi
- 25 MCX + Frites + 3 Sauces + 2 Pepsi
- 3 MCX + frites + sauce + salade de chou + Pepsi
- 4 MCX + frites + sauce + salade de chou + Pepsi
- 6 MCX + Frites + Sauce + Pepsi
- 9 MCX + frites + 2 sauces + 2 salades de chou + 3 Pepsi
- Cheesecake CHOCOLAT CHIPS
- CLEAN WATER
- SALADE DE CHOU
- Sous-marin Gyros
- Sous-marin Pepperoni
- Sous-marin Poulet
- Sous-marin Shawarma
- Sous-marin Shish Taouk
- Sous-marin Steak
- Sous-marin Tacos
- Sous-marin Végétarienne
- Tacos Bœuf (viande hachée)
- Tacos Haricots Noirs


## C. Notes

- Les 2 articles Clover marqués `available: false` dans le snapshot (CLEAN WATER, Cheesecake CHOCOLAT CHIPS)
  sont absents du catalogue v3 mais PRÉSENTS dans le menu du clone : le clone sert des articles
  indisponibles dans Clover.
- Variantes de nom relevées (même article, noms différents) : suffixes « (CROQ. OU AIL) » / « (P. FRITS) »
  dans v3, absents du clone ; « Tacos Boeuf (Viande Hache) » (v3) = « Tacos Bœuf (viande hachée) » (clone) ;
  « Tacos Haricots Noir » (v3) = « Tacos Haricots Noirs » (clone) ; « SALADE DE CHOUX » (v3) = « SALADE DE CHOU » (clone).
- Les « EXTRA » (extras, sauces, substitutions) existent dans Clover comme groupes de modificateurs,
  pas comme articles autonomes — c'est attendu, pas un manque.
- Fiches à vérifier (écart règle ×1,20, déjà signalées dans le catalogue) : Poutine Steak, (2) FROMAGE FETA, Gâteau Oréo.
- Catalogue v3, incohérence interne : l'en-tête annonce 199 fiches, le décompte réel est 198 (Desserts : titre « 17 », 16 fiches).

## Suite 2026-12-10 — décisions de Matt sur les 25 (mêmes règles que BMBD)

### À CRÉER dans Clover (11 articles, prix v3 ramassage = prix Clover)

- Gâteau entier — au choix (Desserts) — 58,95 $
- Cheesecake entier — au choix (Desserts) — 60,00 $
- Brochette de Porc (Pita / Wrap / Assiette) — 5,00 $
- Brochette de Poulet (Pita / Wrap / Assiette) — 5,00 $
- Sauce extra (EXTRA) — 1,50 $
- Extra garniture — salades (EXTRA) — 3,50 $
- Extra sauce — burgers (EXTRA) — 1,00 $
- Extra pizza — Fromage (EXTRA) — 3,99 $
- Extra pizza — Garniture (EXTRA) — 2,00 $
- Extra pizza — Viande (EXTRA) — 3,99 $
- Substitution — petite poutine (EXTRA) — 4,00 $

Création par la session PC ÉCRAN 10 (tableau de bord Clover — pas d'accès Clover depuis le nuage).
Après création : rafraîchir `clone-pppmtl/src/data/clover/inventory.snapshot.json` et régénérer
le catalogue du clone, puis vérifier que les 11 apparaissent dans le menu en ligne.

### Promos emporter ×3 — téléphone seulement, affichées, pas de commande en ligne

- Promo — Repas familial (emporter seulement) — 40,99 $
- Promo — Super familial (emporter seulement) — 59,99 $
- Promo — Une pizza large 14" (emporter seulement) — 16,99 $

Le site les affiche (mode ramassage) ; aucune commande en ligne pour ces trois-là.

### Bols Choix du Chef ×3 — promotions/marketing, hors menu en ligne

- Bol Choix du Chef — Salade régulière — 6,99 $
- Bol Choix du Chef — Salade César — 8,99 $
- Bol Choix du Chef — Salade grecque — 10,99 $

Déjà dans Clover (disponibles) et déjà absents du menu du clone : à garder ainsi.
Non achetables en ligne. (Note : les prix BMBD 8,16 $ / 10,49 $ pour régulière/César ne sont
pas ceux d'Inntime — v3 et Clover Inntime disent 6,99 $ / 8,99 $ ; seule la grecque est
identique partout à 10,99 $.)

### Gâteau Oréo — pas de correction pour Inntime

Gâteau Oréo : 7,99 $ dans v3 et dans Clover, comme tous les autres gâteaux (7,99 $ ;
cheesecakes 8,25 $). La règle de Matt est déjà respectée. Le 8,00 $ était l'état Clover
de BMBD, pas celui d'Inntime — ne pas appliquer.

### Sous-marins ×8 — déjà en ligne

Les 8 sous-marins sont dans le menu du clone (entrées uniques, prix 7 po : 9,00–9,50 $)
et dans Clover aux mêmes prix. Les variantes 14 po de v3 (16,00–17,50 $) ne sont pas des
articles Clover distincts — question ouverte à Matt.


## Vérification de la caisse commune du 10 décembre à 17 h 04 HNE

L’export public documenté dans `clone-pppmtl/scripts/clover/snapshot.ts` a répondu en JSON. Sa source est `clover-api` et son horodatage est `2026-12-10T22:04:31.897Z`. Les 195 articles sont disponibles. L’export comporte 18 catégories et 226 groupes de modificateurs. Le fichier du clone conserve aussi deux identifiants retirés comme indisponibles pour les anciens paniers. Il contient donc 197 entrées. [Source de la caisse commune](https://pppmtl.com/api/public/clover-menu)

| Rapprochement avec le catalogue maître v3 | Résultat |
| --- | --- |
| Deux gâteaux entiers, deux brochettes et sept extras ou substitutions | 11 noms exacts et 11 prix de caisse concordants au cent. Aucun article à recréer. |
| Deux brochettes à l’unité | Références Clover reliées au menu web et mobile. Prix de caisse 5,00 $, ramassage 5,75 $, livraison 6,00 $ avant taxes. Aucune photo officielle attribuée à ces deux fiches. |
| Huit sous-marins de 14 pouces | Huit fiches distinctes dans la caisse. Pour chaque sous-marin, le prix de caisse du format 14 pouces concorde avec le prix de base plus le supplément de taille existant. Le menu conserve un choix de taille par sous-marin. |
| Combos nº 3, nº 4, A, B, C et trois doubles pizzas | Les huit identifiants de caisse figurent déjà dans la table du clone. |
| Gâteau Oréo | 7,99 $ en caisse. |
| Deux gâteaux entiers et sept extras ou substitutions | Présents en caisse. Aucun des neuf articles ne porte un groupe de modificateurs dans cet export. Pour l’achat direct, rapprocher les parfums, les associations plat/extra, les formats et les suppléments des groupes effectivement applicables sur la caisse commune. |

Après intégration, 175 fiches disponibles passent par le catalogue web et mobile du clone. Les trois bols sont exclus du menu. Les trois promotions à emporter ont un lien téléphonique distinct du panier. Le registre et les tests de la branche sont consultables dans les [modifications du catalogue](https://github.com/takatakca/INNTIME.CA/commit/a54e25d71e2fedb422bc0beaf4dac1bbf64000fa).
