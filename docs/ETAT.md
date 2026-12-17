# État du projet inntime.ca — dernier état vérifié

Mis à jour : 2026-12-10 — décisions de Matt appliquées et notées (vérification GitHub et Drive)

## 2026-12-10 — décisions de Matt (ligne clone, mise en ligne)

- **Mise en ligne : OUI** — `inntime.ca` confirmé, avancer sans redemander. **Ligne canonique : le clone de pppmtl.com (PR #3), à grandeur** — même menu complet, mêmes prix, même caisse Clover, mêmes adresses ; les noms de marques sont des noms de marketing enregistrés, les opérations sont identiques.
- **Fusion PR #3 :** `mergeable_state: clean`, CI verte sur `49214f7`, mais l'API refuse la fusion d'une PR brouillon (405). Reste : passer « ready for review » dans GitHub puis fusionner (session PC ÉCRAN 10).
- **Opérateur : Matthieu Wallace Barnard (Matt).** Logo officiel retrouvé en Drive (dossier « Pizza Inntime », « Logo Pizza Inntime.png », 77 Ko, 2026-12-08) — le logo-texte généré du clone est temporaire.
- **Heures NDG : 11 h–23 h** (directive de Matt). **Code postal Hochelaga : H1W 3E4** appliqué.
- **Écart Clover :** voir `docs/CLOVER_ECART_2026-12-10.md` — 30 fiches v3 absentes du registre Clover ; menu du clone : 167 articles, 25 articles hors variantes absents. Menu du clone PAS complet aujourd'hui.
- **Déploiement :** Coolify/Contabo (ticket 16240531435) + bascule DNS à exécuter par la session PC ; WooCommerce de gâteaux toujours en place sur inntime.ca. Aucun achat, aucun envoi externe.

### Suite 2026-12-10 — décisions de Matt sur les 25 (mêmes règles que BMBD)

- **CRÉER dans Clover (11) :** gâteaux entiers ×2, brochettes ×2, extras ×7 — liste et prix dans `docs/CLOVER_ECART_2026-12-10.md` (session PC ÉCRAN 10, tableau de bord Clover).
- **Promos emporter ×3 :** téléphone seulement, affichées sur le site, pas de commande en ligne.
- **Bols ×3 :** marketing, n'apparaissent pas dans le menu en ligne.
- **LOGO :** nouveau logo, librairie ChatGPT takatak.ca@gmail.com — jamais les vieilles photos de Canva (provenance du fichier Drive non vérifiée).
- **Gâteau Oréo :** déjà 7,99 $ comme les autres gâteaux — pas de correction à 8,00 $ (état BMBD, pas Inntime).
- **Orthographe du nom de Matt :** en attente de sa réponse.

## Reprise vérifiée du 6 décembre 2026

- La PR nº 2 de `takatakca/INNTIME.CA` a été fusionnée le 6 décembre 2026. Ancienne tête de fusion : `c133fbaf5171525e88aea66b23497c6c96ab2e4f`. GitHub Actions [47653899823](https://github.com/takatakca/INNTIME.CA/actions/runs/47653899823) : **success** ; `npm test` et comparaison des fichiers générés réussis.
- Commit technique `5c745623304ae1839df068b9929a85442746c1bc` : serveur de prévisualisation HTTP limité à `127.0.0.1` en lancement CLI, normalisation sécurisée des chemins, rejet de requêtes malformées, 11 tests de réponses HTTP en boucle locale intégrés à `npm test`.
- [GitHub Actions 47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) : **success** sur ce commit, y compris tests HTTP et vérification des artefacts du build. La documentation ci-dessous est publiée ensuite et son propre SHA CI doit être vérifié séparément.
- **Preuve LIVE distincte :** ouverture publique de `https://inntime.ca/` le 2026-12-06 : boutique WooCommerce de livraison de gâteaux toujours visible (titre « Cakes 1hr Delivery »), et non le site statique Pizza Inntime. **Aucune publication ni commande réalisée**. La destination commerciale `inntime.ca` est également revendiquée par le dépôt privé `takatakca/cake-concierge`, ce qui impose la décision explicite de Matt avant tout remplacement.
- **Règle Matt :** aucun achat, aucune commande, aucun envoi externe, aucun déploiement ou bascule DNS sans son oui distinct pour l'opération concernée ; ne pas substituer des données simulées aux preuves LIVE. Les vérifications de `npm test` sont locales/CI et ne constituent pas l'acceptation du site en production.



## Fait et vérifié
- Site statique complet dans `site/` (accueil, menu, adresses, mentions légales, 404, sitemap, robots), généré par `scripts/build.mjs` à partir de `data/menu.json` et `data/site.json`. Aucune dépendance, aucun WordPress, aucune base MongoDB.
- Menu : catalogue maître v3 seulement (19 catégories, 198 fiches), prix copiés tels quels ; livraison = affiche × 1,20 ; Bol Choix du Chef en ligne = affiche × 1,40. `npm test` vérifie ces règles, la présence des données canoniques et l'absence de « 24/7 », de WordPress et de MongoDB.
- Vérifié : `npm test` OK (198 fiches, 5 pages) ; pages servies en local (200 / 404).
- Rien n'est déployé : le déploiement Coolify reste BLOQUÉ (ticket Contabo 16240531435). Aucun achat, aucun envoi externe.

## Blocages et décisions pour Matt (à trancher avant la mise en ligne)
1. **Heures NDG** : la fiche Drive « Pizza Inntime - NDG - 6280 Av Somerled » indique 16:00–03:00, la vitrine DoorDash du 2026-12-05 affiche 11:00–22:40, le fichier maître réserve 16:00–03:00 à PPP NDG seulement. Le site applique 11:00–23:00 (brief de l'issue #1). Règle « conflit = on demande » : à confirmer.
2. **Code postal Hochelaga** : l'issue #1 et le README disent H1W 3E4 ; COMPANY-INFORMATION.md dit H1W 2E6. Le site applique H1W 3E4 (brief). À confirmer.
3. **Courriel de marque** inntime.ca@gmail.com : « présumé, non confirmé » dans le fichier maître. Affiché tel que dans le brief ; à confirmer.
4. **Alerte fraude « appel en cours »** : le paquet par marque est détenu par Taktak ; le snippet inntime.ca n'est pas dans le dépôt ni retrouvé dans le Drive. Aucun snippet inventé. Le site actuel n'a ni connexion, ni paiement, ni confirmation de commande (la commande passe par Clover et DoorDash) : rien à protéger pour l'instant. À câbler dès que le snippet est fourni et qu'une page sensible existe.
5. **Photos officielles** (exports Canva finis, bandeau jaune + titre) : non récupérées ; le menu s'affiche sans photo. Visuels repérés dans le Drive : Canva « 0INNpizza bacon 18 » (DAGS5jMYusE), « 0INN Gateau Red Velvet » (DAGT3QM8EBE). Export à faire avec l'accord de Matt.
6. **Uber Eats** : aucun lien Uber Eats pour Pizza Inntime trouvé ; seuls Clover (réseau) et DoorDash (magasin 28519423, NDG) sont reliés. DoorDash Saint-Léonard / Hochelaga : pas de lien connu.
7. **Fiches à vérifier par Matt** (écart avec la règle × 1,20, signalées dans le catalogue) : Poutine Steak, (2) FROMAGE FETA, Gâteau Oréo.
8. **Catalogue v3, incohérence interne** : l'en-tête annonce 199 fiches, le décompte réel est 198 (Desserts : titre « 17 », 16 fiches). Le site reprend les 198 fiches présentes.
9. **Nom du magasin DoorDash** : l'URL contient « 24-7 » ; le site ne l'affiche nulle part, seul le lien l'utilise.

## Prochaines étapes
- Après réponses de Matt : corriger heures / code postal / courriel dans `data/site.json`, puis `npm test` et recommit de `site/`.
- Ajouter l'anglais (EN) et les photos officielles.
- Déploiement Coolify (PostgreSQL seulement si une base devient nécessaire) quand le serveur sera restauré.


## 6 décembre 2026 — améliorations réelles du dépôt, publication non confirmée

Prix de catalogue ramassage/livraison sélectionnables, favoris enregistrés seulement sur appareil, recherche de favoris et impression du menu. Catalogue maître inchangé : 198 fiches / 19 catégories. Source 77f93d2c508a4a20949517121f49713dd5b8cf41. GitHub Actions 47666086605 : success.

Véritable interface EN ajoutée aux cinq pages accueil, menu, adresses, mentions légales et 404, incluant navigation FR/EN et sitemap bilingue. Product names and descriptions remain in official catalogue French, without fabricated translation. Source 1b3c0a676d9eff0f89415e81522e6b707b83fc80. GitHub Actions 47666299019 : success.

Concurrent direct unique examiné : Pizza Pizza (https://www.pizzapizza.ca/?ao=1). Comparatif complet dans docs/COMPETITIVE_AUDIT_2026-12-06.md.

Source Drive vérifiée : dossier Pizza Inntime, COMPANY-INFORMATION v3 et fiches NDG/Hochelaga. Conflits déjà relevés dans ce document maintenus sans inventer de nouvelle donnée.

LIVE NON DÉPLOYÉ : https://inntime.ca affiche toujours une boutique de gâteaux WooCommerce différente du site Pizza Inntime. Le dépôt privé cake-concierge revendique le même domaine. Aucun achat, appel commercial, commande, paiement, message ou changement DNS réalisé.


## 2026-12-09 — Clone pppmtl.com rebrandé (PR #3), ajouté SANS toucher au site statique

Deux lignes de travail coexistent sur ce dépôt ; **Matt doit désigner la ligne canonique** :
1. **Site statique** (racine : `site/`, `data/`, `scripts/`) — ce que `main` publie et vérifie en CI ; PR #4 l'étend (tarification, FR/EN/ES, inscription PostgreSQL).
2. **Clone de pppmtl.com** (`clone-pppmtl/`) — directive de Matt « copie conforme de PPPMTL.COM » : TanStack Start + Clover + PostgreSQL, marque unique Pizza Inntime. Détails, blocages et vérifications : `docs/CLONE_ETAT.md`. Concurrent : `docs/CLONE_CONCURRENT.md` (Welat Pizza) ; l'étude Pizza Pizza reste dans `docs/COMPETITIVE_AUDIT_2026-12-06.md`.

Aucun fichier du site statique n'est modifié par la PR #3 (le diff ne fait qu'AJOUTER `clone-pppmtl/`, `docs/CLONE_*`, `.github/workflows/clone-ci.yml`). Vérifié 2026-12-09 après fusion de `main` : `npm test` racine OK (198 fiches, 5 pages, 16 contrôles HTTP locaux) ; dans `clone-pppmtl/` : `tsc` 0 erreur, `vitest` 275 réussis / 14 ignorés.

Rien n'est LIVE : inntime.ca sert toujours la boutique WooCommerce de gâteaux, `cake-concierge` revendique le même domaine, déploiement Coolify/Contabo non vérifié. Aucun achat, DNS, commande ni envoi client.
