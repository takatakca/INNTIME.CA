# Étude directe de Pizza Pizza — Pizza Inntime, 2026-12-06

Concurrent unique : Pizza Pizza Canada (https://www.pizzapizza.ca/?ao=1). Source officielle consultée le 6 décembre 2026, ainsi qu'une page de restaurant Montréal https://www.pizzapizza.ca/restaurant-locator/quebec/montreal/3235-ave-de-granby/.

| Capacité du concurrent vérifiée sur son site | Ce que Pizza Inntime possède réellement |
| --- | --- |
| Prix/menus localisés selon l'adresse et la succursale | Même catalogue maître pour les trois adresses; prix par succursale non vérifiés, donc non inventés |
| Choix commande en livraison ou ramassage | Vues comparables des prix de catalogue ramassage et livraison pour 198 produits : code commit 77f93d2c508a4a20949517121f49713dd5b8cf41 |
| Favoris et répéter sa commande via un compte | Favoris anonymes persistés seulement dans le navigateur ; aucun compte, aucune répétition de commande fictive |
| Coupons, promotions et Club 11-11 | Absents : aucune offre ou politique commerçante validée, donc aucune réduction inventée |
| Suivi dans l'application et vrais flux de commande | Absent : site Pizza Inntime statique reliant les plateformes existantes, sans API de commande/tracking autorisée |
| Nutrition, catégories produits végétaux et autres options | Absent : le catalogue officiel ne contient pas de certification allergies/ingrédients ; ne pas les inférer |
| Expérience bilingue au Canada | Pages EN accueil, menu, adresses, légal et 404 générées depuis mêmes données approuvées ; commit 1b3c0a676d9eff0f89415e81522e6b707b83fc80 |

Avantage réalisé : transparence des deux prix du catalogue, recherche + favoris sans inscription et sans suivi tiers, menu imprimable et navigation FR/EN. Le prix final peut varier chez le fournisseur, comme indiqué sur le site.

Vérification réelle : https://github.com/takatakca/INNTIME.CA/actions/runs/47666086605 et https://github.com/takatakca/INNTIME.CA/actions/runs/47666299019 ont SUCCESS; les workflows construisent le site, vérifient ses données et son HTTP localhost. Ce ne sont pas des preuves de déploiement public.

Blocage LIVE : https://inntime.ca sert toujours la boutique de gâteaux WooCommerce. Le dépôt distinct cake-concierge revendique aussi le domaine. Aucun achat, envoi externe, paiement ni déploiement sans décision propriétaire par item.
