# État du projet inntime.ca — dernier état vérifié

Mis à jour : 2026-12-05 — signé Taktak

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
