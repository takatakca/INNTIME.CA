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
