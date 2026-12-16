## 16 décembre 2026 — PR #3

Reprise du site statique de main e2787fd0 avec sa vérification Meta. Le clone utilise les images de plats disponibles à la place des photos absentes, vérifie le véritable défaut Inntime et ne propose au plan du site que ses cuisines ouvertes. Vérifier les deux CI. PR #6 reste séparée. La décision du propriétaire sur la boutique de gâteaux et le domaine reste nécessaire. Aucune publication.

# Pizza Inntime — agent handoff (actualisé le 2026-12-14)

## 2026-12-14 — priorité de relève et statut actuel (à lire avant action)

Le fil DroneAir concurrent a été laissé intact après détection de la PR #14 et de son audit en cours. Projet indépendant retenu : INNTIME.CA, branche de travail `claude/build-inntime-site`, PR #3 DRAFT. Dernier commit au moment de ce checkpoint : `4261895aaf8b49af3605ae484cc78cf349af48fa`; aucun merge ni déploiement.

- **Tenant** : le repli silencieux `PPP_TENANT_ID || "pppmtl"` est supprimé dans `8f9037379cc34a381730b2f337b6ee87cc2ca9fb`. Le tenant doit maintenant être configuré explicitement; trois tests ont été ajoutés. Ne pas inventer l'identifiant Inntime : obtenir le mapping et le rôle limité auprès d'un opérateur autorisé.
- **Confidentialité** : l'identité « MontrealHub » est remplacée par Pizza Inntime dans la page candidate FR/EN (commit `4261895aaf8b49af3605ae484cc78cf349af48fa`). Validation juridique et opérateur encore requise.
- **Production** : vérification publique fraîche du 14 décembre : `inntime.ca` sert toujours la boutique WooCommerce de gâteaux. Matt a approuvé le domaine Pizza Inntime, mais le dépôt `cake-concierge` le revendique aussi. Aucun changement DNS ni bascule ne doit être fait sans identification Coolify, sauvegarde WooCommerce restaurable et rollback éprouvé.
- **CI** : Clone CI [49298989241](https://github.com/takatakca/INNTIME.CA/actions/runs/49298989241) SUCCESS sur le commit de code `f22bb75d`; CI générale [49298989072](https://github.com/takatakca/INNTIME.CA/actions/runs/49298989072) SUCCESS. Ces validations couvrent le code, pas la production.
- **Clover** : les neuf associations parent/option/taxe et le snapshot courant restent à confirmer sur une session marchande autorisée; ne pas créer ou modifier d'articles.

Prochaine action sûre : attendre et relire le run Clone CI, puis poursuivre les tests et la revue de code non destructifs. Les preuves Coolify, base/tenant, backup/restore/rollback et Clover restent des gates externes. Aucun courriel, achat, paiement, commande, reset, déconnexion, fusion, migration, déploiement ou changement DNS.


## Pizza Inntime — 10 décembre 2026, 17 h 13 HNE

**NON FINALISÉ.** Le domaine public renvoie HTTP 200 pour la boutique WooCommerce de gâteaux. Sur ce domaine, `/healthz` renvoie une page HTML 404. Le code du restaurant est dans la [PR nº 3](https://github.com/takatakca/INNTIME.CA/pull/3), branche `claude/build-inntime-site`, sous `clone-pppmtl/`. Dernier code vérifié [ff625eb5](https://github.com/takatakca/INNTIME.CA/commit/ff625eb5898dae6928e63a3f5d945dae6bab71e1). La PR nº 4 demeure un brouillon distinct.

**Caisse et menu.** Les 11 articles demandés existent aux prix v3 dans le registre commun. L’instantané a été rafraîchi. Deux brochettes à l’unité ont rejoint le menu web et mobile, qui expose 175 fiches disponibles. Les huit formats 14 pouces correspondent aux huit suppléments de taille déjà offerts. Les neuf autres fiches (deux gâteaux entiers et sept extras ou substitutions) demandent un rapprochement des options avant activation dans le panier. Détails et preuves dans [le rapprochement Clover](CLOVER_ECART_2026-12-10.md).

**Contenu, liens et formulaires.** Cinq anciennes routes retirées du plan du site. La fiche de référencement texte renvoie aux emplacements réels. Le formulaire d’abonnement sans traitement, les demandes de rappel sans service, la recherche en ligne d’une commande téléphonique et la promesse de points sur le bouton de commande ont été retirés des parcours concernés. Le suivi d’une commande téléphonique donne le numéro de l’établissement. Les promotions à emporter affichent leur prix et leur lien d’appel en FR, EN et ES. Les sections sans avis ni publications authentifiées sont masquées. Les contrastes, la structure des libellés et la navigation au clavier de la galerie ont été corrigés. [Comparatif Pizza Velat](CLONE_CONCURRENT.md)

**Vérifications du code.** CI générale [48659619130](https://github.com/takatakca/INNTIME.CA/actions/runs/48659619130) et CI du clone [48659619071](https://github.com/takatakca/INNTIME.CA/actions/runs/48659619071) réussies. TypeScript réussi. ESLint signale 21 avertissements et zéro erreur. Vitest a réussi 290 tests généraux et 14 tests dans le job PostgreSQL isolé. Le contrôle du build vérifie 16 pages du sitemap, le code 404 d’une URL inconnue et l’identité `pizza-inntime` avec le SHA.

Sur le serveur de test du même code, 255 chemins internes distincts issus des liens et des ressources HTML ont répondu HTTP 200. Chromium a parcouru les 16 pages en 390 × 844 et 1 440 × 900. Les 32 audits automatisés axe des règles WCAG 2 A/AA et 2.1 AA sélectionnées ont relevé zéro violation et zéro débordement horizontal. Essais interactifs aux deux tailles réussis pour les trois offres en FR/EN/ES, le lien téléphone, les deux brochettes et la validation du formulaire de suivi. Les tests bloquaient les requêtes externes. Les observations locales sur l’accueil et le menu ne certifient ni les performances en production ni l’usage d’un lecteur d’écran.

**Production et prochaine relève.** Repartir de la PR nº 3. Conserver les 11 identifiants de caisse. Rapprocher les options des neuf fiches restantes et les taxes ou associations applicables avant d’autoriser leur vente en ligne. Vérifier le logo officiel et les deux originaux photo. Pour la bascule, identifier dans Coolify le projet, l’application, la branche et le domaine associés au clone, réconcilier le déploiement concurrent de `cake-concierge`, puis identifier une sauvegarde spécifique du WooCommerce et démontrer sa restauration et le retour arrière sur une copie isolée. La session Coolify déjà ouverte était utilisée ailleurs et aucune vue distincte exploitable de ses ressources n’a été obtenue. Aucun changement marchand, fusion, DNS, déploiement, transaction, signature ou clic d’approbation Gmail. Avis « TERMINÉ — Pizza Inntime » à takatak@muse.ai **NON ENVOYÉ**. [Journal Drive du projet](https://docs.google.com/document/d/1Hgc--ppO8g54Zjr04S0GwVY-YxslweU9RBESeIudogE/edit?usp=drivesdk)


**Repository:** `takatakca/INNTIME.CA`, default branch `main` (public).

**Last verified baseline:** merge PR #2 SHA `c133fbaf5171525e88aea66b23497c6c96ab2e4f` and Actions [47653899823](https://github.com/takatakca/INNTIME.CA/actions/runs/47653899823) **success**. The previous report that GitHub Actions were blocked is obsolete.

**Completed task:** Improved `scripts/serve.mjs` with safe URL decoding and filesystem containment and added `scripts/smoke.mjs` with 11 HTTP requests to a Node server bound to `127.0.0.1`; updated `package.json` so `npm test` runs build, data checks and loopback smoke tests. Source SHA **`5c745623304ae1839df068b9929a85442746c1bc`**. [Actions 47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) completed with **success** and unchanged generated `site/`. This document and the other continuity files follow in a documentation-only commit; query the live `main` SHA and check its Actions.

**Files modified:** `scripts/serve.mjs`, `scripts/smoke.mjs`, `package.json`, `WORKLOG.md`, `docs/ETAT.md`, `AGENTS.md`, and all five continuity documents.

**Verification commands:** GitHub-hosted `npm test` (which performs `npm run build`, `npm run check`, `npm run smoke`); `git diff --exit-code -- site`. All green on the source SHA above. Read-only public `https://inntime.ca/` on 2026-12-06 still shows the cake WooCommerce shop, not Pizza Inntime. No external purchases, communications, checkout or deployment were made.

**Current task / blockers:** Real production publication is blocked by a competing claim from `takatakca/cake-concierge` on `inntime.ca`, unverified Coolify/Contabo host (ticket 16240531435), unknown WooCommerce backup/rollback and business decisions on hours/address/email/menu inconsistencies. Photos/EN/optional Uber Eats link remain pending. See `docs/ETAT.md`, `docs/TASK_QUEUE.md`.

**Required access/approval:** Matt's specific approval of the single target repository/domain and each outside operation; verified intended host, backup and rollback credentials through a secure channel (never store secrets in GitHub or Drive).

**Next exact action:** Verify the Actions result for the latest documentation SHA. Continue only internal safe enhancements. When domain choice, restored host, canonicals and owner approval are recorded, stage and verify the published source on the actual `inntime.ca` host; never treat isolated CI as a live deployment.

**Deployment:** **NOT PUBLISHED / NOT VERIFIED**. No DNS changes.


## 2026-12-06 — dernière reprise vérifiée (lire avant toute action)

Branche main, dépôt takatakca/INNTIME.CA. Derniers commits SOURCE : 77f93d2c508a4a20949517121f49713dd5b8cf41 (comparaison de prix, favoris locaux, impression) et 1b3c0a676d9eff0f89415e81522e6b707b83fc80 (générateur EN de cinq pages avec mêmes données canoniques). Ce fichier de relève est mis à jour ensuite : relire HEAD et CI avant toute action.

Fichiers modifiés : scripts/build.mjs, scripts/check.mjs, scripts/smoke.mjs, scripts/menu-client.js, scripts/menu-extra.css, scripts/en-pages.mjs, site/menu.html, site/assets/menu.js, site/assets/style.css, site/sitemap.xml, site/en/* et les pages FR pour le lien EN; puis WORKLOG, README et docs de relève.

VÉRIFICATION RÉELLE : GitHub Actions 47666086605 (SHA 77f93d2c508a4a20949517121f49713dd5b8cf41) et 47666299019 (SHA 1b3c0a676d9eff0f89415e81522e6b707b83fc80) terminées en SUCCESS ; npm test, construction statique, vérification des 198 prix, 16 requêtes HTTP localhost et git diff --exit-code -- site. Nouveau commit docs doit être vérifié séparément.

Google Drive : dossier Pizza Inntime (1DwfrJbrD2RVG1f2uue9T-cF2CNUUlXR8), COMPANY-INFORMATION officiel v3 lu, plus fiches NDG et Hochelaga. Conflits sur heures NDG, H1W 2E6/3E4, courriel, exception de prix et catalogue 198/199, non arbitrés.

Concurrent unique audité : Pizza Pizza, https://www.pizzapizza.ca/?ao=1. Comparatif et limites dans docs/COMPETITIVE_AUDIT_2026-12-06.md. Le code ne crée aucun faux compte, rabais, commande ou tracking.

Statut LIVE : inntime.ca affiche encore la boutique de gâteaux WooCommerce, NON ce site Pizza Inntime. Domain collision with private cake-concierge; Coolify/Contabo actual server unverified (historical ticket 16240531435). Aucun achat, message, commande, API payante, déploiement ou bascule DNS effectué.

Prochaine action exacte : lire GitHub HEAD/CI, traiter défauts vérifiés; obtenir choix explicite de Matt sur marque/domaine et oui par item, sauvegarde WooCommerce/restauration, hôte disponible, données commerciales confirmées, liens Clover et DoorDash réels; seulement ensuite déployer et vérifier inntime.ca avant toute mention 100%.

## Relève Google Drive synchronisée — 2026-12-06

Document ajouté dans le dossier Drive privé Pizza Inntime, relu après écriture : https://docs.google.com/document/d/1Hgc--ppO8g54Zjr04S0GwVY-YxslweU9RBESeIudogE/edit?usp=drivesdk

Il contient les SHA et CI vérifiés, l'étude Pizza Pizza, les améliorations code/EN et les blocages LIVE. Le COMPANY-INFORMATION v3 original de Drive n'a pas été modifié. Aucun déploiement ni opération client externe. Vérifier de nouveau main SHA et CI après ce commit documentaire.
