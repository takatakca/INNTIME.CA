## 17 décembre 2026 — PR #4

Le clone de main est conservé et le site statique trilingue a été régénéré avec la vérification de domaine. Le contrôle local de 198 articles passe. Vérifier la CI, sans déduire de ce test que le service est en ligne.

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

## 2026-12-07 — reprise isolée
Branche taktak/pricing-language-20261207. Commits 7c19c176f30b6f965456804c5aa5adb0549b7f4f et 88e338add466ffaf386079fb9619cf778c57c03b : générateur calcule ramassage DoorDash ×1,15 et livraison standard ×1,20 en cents; conserve exceptions Bol et trois fiches documentées. Catalogue source intact. Restent formats, libellés EN, contrôles des prix générés, reconstruction site/, CI, FR/EN/ES, inscription réelle et rabais officiel, aide, Loi 25, photos, mobile. Analyse Pizza Pizza existante. Drive bloqué faute d'autorisation, aucune nouvelle demande. Domaine, Contabo 16240531435, contact Loi 25 et exceptions réservés à Matt. Aucun déploiement, DNS, fusion ou courriel TERMINÉ. Prochaine étape : terminer prix et tests avant sélecteur.

## 2026-12-07 — contrôle tarifaire suivant
92e716bfb1fe773fa4816be2237cbcce9543b943 : libellés EN de commande traduits, ramassage DoorDash explicite, formats identifiés comme base → livraison. ac827c1514f701294774ff5d19f3140fa95c6039 : assertions des prix rendus FR/EN pour chaque produit, exceptions conservées. Tests écrits mais non exécutés; site/ non reconstruit, CI non certifiée. Prochaine action : reconstruire et exécuter npm test, contrôler formats (ramassage ×1,15 par variante), puis FR/EN/ES. Inscription, rabais, aide, SMTP/PostgreSQL, Loi 25, photos, mobile, commandes et paiements LIVE non certifiés. Drive bloqué, aucune demande. Quatre décisions Matt inchangées. Aucun déploiement, fusion, DNS ou courriel TERMINÉ.

## 2026-12-07 — preuve CI
Run push 47792937572, SHA a0d815741f2884a992259503a70c9713b4fdc43d, job 146539463496 : npm test SUCCESS (Node 22.23.5, build 198 produits, check FR/EN réussi, 16 HTTP localhost). CI globale FAILURE exclusivement sur git diff --exit-code -- site : artefacts committés obsolètes. Prochaine action : régénérer et committer site/ sans affaiblir le contrôle, puis vérifier nouvelle CI; formats variantes et sélecteur FR/EN/ES restent à faire. Aucun déploiement ni DNS ni fusion. Drive bloqué sans nouvelle demande; quatre décisions Matt inchangées; courriel TERMINÉ non envoyé. Autres exigences de la relève précédente restent ouvertes.

## 2026-12-07 — synchronisation des artefacts
Les cinq fichiers site/ signalés par le diff CI 47792937572 ont été synchronisés à partir du diff réel, avec vérification du contexte et des nombres de lignes avant écriture : a722fab9, b91d44da, bc611f98, c6539ef8, b0043593. Nouveau run 47801104318 en cours au contrôle. Contrôle git diff --exit-code -- site intact. Prochaine étape : vérifier CI de b0043593 et de la relève, terminer variantes, FR/EN/ES et autres exigences. Pas de fusion avant validation; aucun déploiement ni DNS ni modification boutique de gâteaux. Drive bloqué, aucune demande; Matt non relancé; courriel TERMINÉ non envoyé.

## 2026-12-07 — CI verte et variantes
CI 47801104318 (b0043593) et 47801132876 (509c80af) SUCCESS confirmées. Catalogue source : 50 fiches avec formats, 103 paires base/livraison analysées, aucune paire non parsée ni écart ×1,20. Commits 47bc838d et b2652c94 ajoutent ramassage ×1,15 aux formats et libellés FR/EN trois canaux. Nouveau rendu non encore synchronisé ni CI vérifiée; ajouter assertions variantes, reconstruire site/ et vérifier CI avant fusion. FR/EN/ES et autres exigences restent ouvertes. Drive bloqué, aucune demande; Matt non relancé; aucun déploiement, DNS, fusion, modification boutique ou courriel TERMINÉ.

## 2026-12-08 — variantes synchronisées
Runs 47807284906, 47807297896, 47807317559 failure; dernier job 146588499623 npm test success, diff site failure. Diff réel appliqué avec contrôle du contexte aux deux menus : e201e451 et bbea5e68. Assertions indépendantes 103 variantes FR et EN ajoutées dans 56f25461. Nouvelle CI à vérifier; sélecteur FR/EN/ES ensuite, inscription, popup, reconnaissance, aide, SMTP/PostgreSQL, Loi 25, photos et LIVE restent ouverts. Drive précédemment bloqué, aucune nouvelle demande dans cette passe. Aucun déploiement, DNS, fusion, modification boutique ou courriel TERMINÉ; quatre décisions Matt non relancées.

## 2026-12-08 — CI variantes verte, début langue
48018845646 (56f25461) et 48018876954 (fca6cb63) SUCCESS. Commit a53eaff845516860c9ac115004940a4caef555ca ajoute scripts/language-client.js (détection navigateur, préférence locale, routes autorisées). Module non raccordé aux pages, ES non généré, tests non exécutés; corriger garde de session pour mémoriser dès la première visite même si langue identique, puis intégrer sélecteur et pages ES, reconstruire et tester. Inscription/popup/aide et autres exigences restent ouvertes. Drive précédemment bloqué, non sollicité. Aucun déploiement, fusion, DNS, modification boutique ou courriel TERMINÉ. Matt non relancé.

## 2026-12-08 — raccordement langue partiel
CI 48023237271 (a53eaff8) et 48023260226 (ca39688e) SUCCESS, sans preuve fonctionnelle du module isolé. e473bcce corrige garde première visite; 0abea7ca raccorde sélecteur FR/EN et copie JS dans build des dix pages existantes. ES volontairement non proposé tant que pages absentes. Rendu site/ non synchronisé, nouvelle CI et tests navigateur à faire. Prochaine étape : générer ES, ajouter routes/options ES, tester et synchroniser tous artefacts; inscription/popup/aide ensuite. Drive précédemment bloqué, non sollicité; aucune fusion, déploiement, DNS, modification boutique ou courriel TERMINÉ. Matt non relancé.

## 2026-12-08 — ES générateur
82d6ab64cf16b609c0f492b29f093db9b37cc2eb ajoute scripts/es-pages.mjs, cinq pages dérivées du catalogue. cc47e01ab23e69ab7bf64e5b38e2ff1652923ead raccorde routes ES, sélecteur trois langues et sitemap. Traduction essentielle à relire, scripts menu et tests navigateur à adapter ES. Build non exécuté dans cette passe, site/ non synchronisé, CI non vérifiée. Attention aux nouveaux fichiers non suivis : git diff seul ne suffit pas. Prochaine étape : exécuter build, récupérer tous artefacts FR/EN/ES et JS, tests de navigation et prix ES, CI. Drive précédemment bloqué, non sollicité. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ. Autres exigences ouvertes.

## 2026-12-08 — correction build ES
CI 48029500364 failure, job 147350547356 : es-pages.mjs ligne 35 SyntaxError Invalid regular expression flags. 67da1132 corrige concaténation, orderLinks et retour inicio, libellés légaux ES. 2b569a46 étend assertions prix et variantes à ES et présence sélecteur sur 15 pages. Nouvelle CI non vérifiée, artefacts non synchronisés; récupérer build complet y compris nouveaux fichiers, tester navigation réelle et mobile. Les cinq pages incluent 404, pas confidentialité (encore à faire). Drive précédemment bloqué, non sollicité; aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ. Autres exigences ouvertes.

## 2026-12-08 — build trilingue réussi, synchronisation
CI 48034832565, 48034852846, 48034871582 failure; dernier job 147368967322 npm test SUCCESS, 1188 comparaisons, 309 variantes, présence sélecteur 15 pages, 16 HTTP localhost; diff site failure. Dix HTML FR/EN et sitemap synchronisés depuis diff réel, language.js ajouté f5235c8. Workflow isolé 5d210f57 pour générer et committer site/ incluant cinq nouveaux HTML ES; aucun run trouvé au premier contrôle. Vérifier exécution, commit bot, CI et fichiers non suivis; tests navigateur/mobile encore nécessaires. Drive précédemment bloqué, non sollicité. Aucun déploiement, fusion, DNS, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — synchronisation complète et tests navigateur
CI 48038858549, sync 48038858720, CI 48038891296 SUCCESS. Les cinq HTML ES lus directement sur branche, 15/15 présents. Commit 938202a4 ajoute workflow Chromium desktop 1440x900 et mobile 390x844, détection ES, changements EN/FR/ES, persistance, route menu et 198 articles, réseau externe bloqué. Aucun run visible au premier contrôle; ne pas certifier avant logs. Drive précédemment bloqué, non sollicité; aucune fusion, déploiement, DNS, modification boutique, relance Matt ou courriel TERMINÉ. Inscription/popup/aide, SMTP/PostgreSQL, Loi25, photos et LIVE restent ouverts. Analyse Pizza Pizza existante, non répétée.

## 2026-12-08 — Chromium vert, inscription amorcée
CI 48043342553 et 48043369175 SUCCESS; navigateur 48043342716 job 147398037028 SUCCESS, logs PASS desktop 1440x900 et PASS mobile 390x844. Détection ES, changements FR/EN/ES, persistance, 198 articles, 16 HTTP local validés. Commit 392d43e1 ajoute schéma PostgreSQL inscription et jetons hachés, non appliqué ni testé. Restent service serveur, SMTP TLS, vérification email, session sécurisée, popup trilingue et rabais officiel non confirmé. Drive précédemment bloqué; synchronisation à tenter séparément. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — service inscription et SMTP
CI 48046855597 et 48046873979 SUCCESS (tests statiques, pas SQL). Drive relève précédente relue et confirmée. c17f229f ajoute service PostgreSQL paramétré, jeton aléatoire haché 30 min et consommation atomique; 3a676bae ajoute adaptateur Nodemailer SMTP TLS 465/587 sans fallback. Modules non raccordés, dépendances et tests intégration à ajouter. Restent limitation de débit, réponse uniforme, session sécurisée, endpoints, popup, rabais non confirmé, aide, Loi25, photos, LIVE. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — dépendances et sessions
CI 48050147085, 48050163063, 48050183754 SUCCESS. Drive relu. Branche distante taktak/pricing-language-20261207, pas main; PR vers main seulement après tests et autorisation. c98a81fb déclare pg/nodemailer; 101624e9 ajoute tables sessions/limitation; d0810e18 ajoute sessions hachées, cookie Secure HttpOnly SameSite et compteur atomique PostgreSQL. Lockfile, installation, endpoints, intégration réelle, popup et tests restent à faire; aucune certification SQL/SMTP. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — réconciliation et PR
Branches distantes main, claude/build-inntime-site, taktak/pricing-language-20261207 confirmées. Comparaison main 16820b85...c990d4d3 : 58 ahead, 0 behind, 32 fichiers. Les cinq SHA contestés récupérés individuellement et ancêtres de la branche. PR #3 indépendante; nouvelle PR #4 brouillon ouverte vers main, non fusionnée. d3884d99 ajoute workflow lockfile et npm ci isolé, exécution non vérifiée. Endpoints, popup, intégration SQL/SMTP restent ouverts. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — lockfile et HTTP
PR4 ouverte draft, tête initiale fa030c4c. CI 48057400407 success; lockfile 48057400381 job 147446358350 génération/npm ci/npm test success, push rejeté fetch first, lockfile distant 404. Audit signale 1 high. c785d464 ajoute fetch/rebase sans force et audit JSON; 60a7449d ajoute handlers HTTP signup/verify/session/logout, contrôle origin, taille, limites IP/email, cookies. Non raccordé au serveur, tests non exécutés. Restent audit/correction, lockfile distant, page confirmation POST, popup, intégration réelle et autres exigences. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — lockfile publié, sécurité et serveur
48062365268 et 48062365241 SUCCESS, rebase et push 6af798b sans force, package-lock distant lu (nodemailer 7.0.13). Audit high GHSA-p6gq-j5cr-w38f, fix npm 10.6.4. 268320e6 épingle 10.6.4, a41edea4 relance lockfile avec audit high bloquant. 7a358c6a ajoute injection API serveur, a21f655a raccorde pg TLS, SMTP et sessions via serveur dédié. Nouvelle CI/lockfile/audit non vérifiés, serveur non exécuté; restent page confirmation, popup, tests intégration SQL/SMTP et autres exigences. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — audit zéro et interface inscription
48065001194 SUCCESS; 48065001322 audit 0 vulnérabilité, npm ci/test success, push concurrent rejeté. 17ba14a5 retry fetch/rebase sans force; lockfile distant désormais lu Nodemailer 10.6.4. e9cc3cc4 popup FR/EN/ES conditionné à session serveur, a6163d42 raccord build; d6df3225 page confirmation GET sans consommation, fde1c581 JS POST (premier create 409, retry réussi). Rendu site/ à synchroniser, tests navigateur/SQL/SMTP non exécutés; rabais non confirmé, aucun montant inventé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — reconstruction et intégration
PR4 tête initiale 66be86c4 confirmée draft. CI 48071214322, lock 48071214241, 48071238734 success; 48071258279/48071282421/48071307773/48071335438 failure; dernier npm test success, diff site failure. Build effaçait verify.js; 2a0c9fdf et 418e931b préservent source et copie. 05e4f8d5 relance sync avec retry sans force. ee705204 workflow PostgreSQL 16 isolé, inscription/jeton/session/révocation/limite, SMTP simulé explicitement; exécution non vérifiée. Restent preuve sync, SMTP TLS réel, popup navigateur, autres exigences. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — PostgreSQL et synchronisation verts
48077443765 job 147516056673 SUCCESS PostgreSQL 16 réel inscription, jeton unique, session, révocation, limite; SMTP simulé. 48077412473 sync SUCCESS, 15/15 HTML lus avec signup.js et deux assets présents; PR4 tête 4269ba02 CI 48077471313 SUCCESS. fc4bf42b ajoute workflow SMTP STARTTLS local authentifié et Chromium FR/EN/ES, non exécuté au contrôle; attention test HTTP localhost avec origin HTTPS injectée, à remplacer par vrai HTTPS pour preuve cookie/origin. Rabais non confirmé, autres exigences ouvertes. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — SMTP HTTPS et aide
CI 48081606799 SUCCESS; SMTP/browser 48081607152 job 147530860336 FAILURE EACCES port 587, aucun SMTP reçu. b8847804 corrige port privilégié sur runner isolé et vrai HTTPS sans injection origin (certificat test accepté par Chromium). 3203f510 aide FR/EN/ES avec téléphone officiel, 5142c058 intégration CSS sticky et build, 0345cb45 relance sync. Tests nouveaux non vérifiés, absence chevauchement mobile non certifiée; Loi25 reste à faire, rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — diagnostic confirmation et Loi25
PR4 tête bba338ff confirmée, aucun run push retrouvé pour cette tête. 48088532984/48088559869 et sync 48088609825 success; 48088532902 job 147555528720 failure ligne 40 confirmation timeout, après assertions réception SMTP et extraction jeton FR (preuve indirecte, pas PASS complet). e31b270f strict-origin et bouton désactivé, c59e917b activation après handler; f8d6eeea diagnostic statut POST, preuve SMTP distincte et test chevauchement aide; dc963032 sync; 40fc7a73 plan Loi25 bilingue, contact non confirmé. Nouveaux tests non vérifiés, droits non implémentés. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — droits confidentialité
PR4 tête initiale 14a0858b confirmée. f8d6eeea CI 48092508482 failure; SMTP/browser 48092508395 job 147569656307 en cours, logs 404 BlobNotFound. a97596df table demandes Loi25, d642b0d7 service export/demandes, f0ce2da1 endpoints authentifiés, 5bac0815 raccord serveur. Migration et tests non exécutés, demandes seulement enregistrées (pas résolution automatique), interface et politique FR/EN, retrait réel, traitement et contact professionnel restent. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — SMTP FR reçu et tests confidentialité
PR4 tête initiale 57b8c61f. 48092508395 job 147569656307 FAILURE après log explicite PASS SMTP TLS received fr, verification HTTP 400. f66e0de4 décode quoted-printable et vérifie hash PostgreSQL du jeton avant POST, diagnostic sans jeton; cause MIME hypothèse à confirmer. dd2d2279 ajoute migration privacy et tests HTTP export/demandes quatre types, 401/403, PostgreSQL isolé. Nouveaux runs non vérifiés, aide mobile non atteinte, droits traitement et politique restent. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — confidentialité testée
CI 48101949326/48101976477 SUCCESS; intégration 48101976402 job 147603430851 SUCCESS migration privacy, export authentifié, quatre demandes, refus 401/403, neuf contrôles inscription acquis. SMTP 48101949384 encore en cours au second contrôle, confirmation HTTP200 et aide non certifiées. 8dfeec88 interface privacy FR/EN/ES authentifiée, 1c2f995e intégration build, d8c3f809 relance sync. Interface non testée, traitement demandes, politique, consentement et contact restent. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — politique et consentement
PR4 tête initiale 768ec674 confirmée; sync 48103980781 SUCCESS, 15/15 HTML privacy.js et asset identique source, CI 48103980654 failure avant sync, aucun run push tête. SMTP 48101949384 toujours en cours deux contrôles, logs 404 BlobNotFound. c09fe805 projet politique FR/EN/ES avec Pierre Lévesque, contact/durée non confirmés; 0613bf44 préférence facultative refus par défaut révocable (aucun tracker ajouté, pas preuve de blocage futur); 688f0be5 intégration build, a0a7e6e5 sync. Nouveaux tests non vérifiés, traitement demandes et contact restent. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — consentement reconstruit et tests
48107237916 sync SUCCESS, 48107237705 CI avant sync failure. 15/15 HTML consent.js, 3/3 mentions Pierre Lévesque, asset identique source. SMTP 48101949384 toujours in_progress, logs 404 BlobNotFound au contrôle 16:46:49Z. 6f0187e8 workflow Chromium consentement FR/EN/ES refus/accord/persistance/retrait et absence requêtes externes; 373a0b5d limite SMTP 12 min et fermeture ressources, relance. Nouveaux runs non vérifiés; HTTP200, trois parcours, aide et traitement droits restent. Rabais non confirmé. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — consentement PASS et diagnostic SMTP
PR4 tête initiale 793bb949. 48110247422 job 147632985459 SUCCESS 15/15 consentement FR/EN/ES; CI 48110247267/48110270068 SUCCESS. SMTP 48110269756 CANCELLED après PASS SMTP TLS received fr et assertion hash PostgreSQL, aucun HTTP200. Ancien 48101949384 in_progress logs 404. ebfebe2b timeout confirmation 10s, log HTTP, catch avant cleanup borné 5s et exit explicite; nouveau run non vérifié. 15/15 pages privacy/consent et assets identiques sources relus. Aide, traitement droits, contact, LIVE restent. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — confirmation HTTP200 FR
CI ebfebe2b 48115993339 SUCCESS; SMTP 48115993352 job 147653419000 CANCELLED après PASS SMTP TLS received fr 17:18:40.0239363Z et Confirmation HTTP 200 fr 17:18:40.1557951Z. Aucun PASS parcours complet. b8699bc2 retire lecture eager verified.json dans message assertion, borne navigation/actions et journalise UI/session/pop-up; cause du blocage après HTTP200 hypothèse, nouveau run non vérifié. EN/ES, aide mobile, traitement droits, contact et LIVE restent. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — SMTP/HTTPS/Chromium 3/3 PASS
PR4 tête initiale 5dc3b1cf draft non fusionnée. b8699bc2 CI 48118575533 SUCCESS, SMTP/browser 48118575666 job 147662621086 SUCCESS. Logs réels 17:28:35–37Z PASS SMTP TLS received, Confirmation HTTP 200, PASS confirmation UI, PASS authenticated session and popup suppression, PASS SMTP TLS received and signup browser pour fr/en/es. Assertions hash PostgreSQL, ouverture/fermeture aide et absence intersection main a.btn/main button franchies; FR desktop 1440x900, EN/ES mobile 390x844, contrôle ponctuel seulement. PostgreSQL et SMTP locaux isolés, pas production. Restent traitement droits, contact/durée, photos, exceptions catalogue, rabais non confirmé, autorisation domaine/Coolify et preuves LIVE. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — CI réconciliée et travaux indépendants
89c4a9be CI 48120660409 SUCCESS; b8699bc2 48118575533/48118575666 SUCCESS reconfirmés, aucun échec sur ces runs. 64d665e7 service résolution hors HTTP (identité/retention déclarées par opérateur, non authentifié par module; accès et rejet nécessitent traitement externe, audit décision et tests restent; ne pas utiliser en production). e0de2345 six exceptions catalogue documentées sans changer prix. 6ff557ed workflow mobile 3 langues ×3 largeurs ×4 pages ×3 positions, non vérifié. Photos officielles non certifiées, contact/durée, rabais, domaine/Coolify et LIVE restent. Aucun déploiement, fusion, DNS, modification boutique, relance Matt ou courriel TERMINÉ.

## 2026-12-08 — contrôle mobile étendu
CI ac0002fc 48125868187 SUCCESS, b8699bc2 48118575533/48118575666 SUCCESS reconfirmés. 6ff557ed mobile 48125835995 job 147688444399 FAILURE fr 320 home scroll0 overlap true. 1f2d67e9 remplace sticky par flux normal aligné droite (aide non persistante), 466226aa relance tests sur build/help. Canva DAGS5jMYusE et DAGT3QM8EBE accessibles, une page 940x788 chacun; visuels non inspectés, aucun prix/photo certifié. CI 64d665e7 48125773017 et intégration 48125773069 SUCCESS mais résolution non testée spécifiquement. Six exceptions inchangées. Production non touchée, preuves restent. Aucun courriel TERMINÉ.

## 2026-12-08 — mobile 320 overflow
PR4 tête initiale 52ffef91, aucun run push. CI 48127799816/48127809816/48127848106/48127861523 FAILURE, sync 48127848052 SUCCESS. Mobile 48127809229 job 147695501004 FAILURE fr 320 home overflow true après assertion overlap franchie. 9974669d grilles et contrôles étroits, ba12c56b diagnostic éléments débordants, sync relancé. Tests nouveaux non vérifiés. Photos Canva non inspectées, résolution Loi25 non testée, exceptions réservées, preuves LIVE restent. Aucun déploiement, fusion, DNS, modification boutique ou courriel TERMINÉ.

## 2026-12-08 — mobile 108/108 PASS et audit Canva
PR4 tête initiale 90fd43fd sans run push. Mobile 48131267136 et 48131275214 SUCCESS, 36 lignes PASS chacun, 108 configurations; CI 48131267134/48131275370/48131297575 FAILURE avant sync, dernier job 147707863032 diff site seul; sync 48131297581 SUCCESS. Canva deux sources lues textuellement: bacon 18 et Red Velvet, chiffres tarifaires et disclaimer GT2024, adresse Léger; non admissibles comme photos sans prix. Pixels non inspectés. Audit documenté. Résolution Loi25 authentification/audit/email/tests restent, aucune modification production ni courriel TERMINÉ.

## 2026-12-08 — opérateur Loi25
PR4 tête initiale 1e6c1f8f CI 48134967895 SUCCESS; 90fd43fd aucun run push. cf8eec1d tables opérateurs et décisions indépendantes; 5f81ade6 authentification jeton aléatoire 32 octets hash SHA256 et audit transactionnel; 8338f8eb tests PostgreSQL authentification invalide, langue, replay, rétention, révocation, suppression et audit. Nouveaux tests non vérifiés. Rectification email sécurisée, preuve identité/rétention réelle, provisionnement opérateur, accès/rejet et politique conservation restent. Aucun déploiement, fusion, DNS, modification boutique ou courriel TERMINÉ.

## 2026-12-08 — résolution PASS et correction email
PR4 tête initiale 57125a83 CI 48137652924 SUCCESS; cf8eec1d 48137571719/48137571785, 5f81ade6 48137595766/48137595821, 8338f8eb 48137631864/48137632323 SUCCESS. Job 147730316754 log PASS operator authentication, rectification, replay rejection, retention guard, session revocation, deletion and independent audit. 67125be0 migration challenges, 63f66f12 service double confirmation ancienne/nouvelle boîte, b5f5230a résolution transactionnelle et révocation, 31d5e7db tests avec callback SMTP simulé. Nouveaux tests non vérifiés. Raccord HTTP authentifié, SMTP réel, expiration/retry, récupération accès ancienne boîte, login après correction, provisionnement et preuves identité/rétention restent. Aucun déploiement, fusion, DNS, modification boutique ou courriel TERMINÉ.

## 2026-12-08 — email correction 7/7 PASS et raccord HTTP/SMTP
31d5e7db intégration 48141368148 job147743608710 SUCCESS, log 19:23:33.9547799Z PASS dual mailbox email correction, token replay rejection, retention guard and single resolution; SMTP callback simulated. Huit CI 48141288186/48141288266/48141315048/48141314892/48141343303/48141343236/48141368185/48141368148 SUCCESS. 845762cb SMTP TLS adapter, 72085444 routes start/confirm, a854b3f4 client, 294526d2 server, fe67f5a3 preserve route, 88f2fd7a sync. Nouveaux tests non vérifiés. Interface start, SMTP réel correction, reconnexion, récupération ancienne boîte, retry, expiration, photos et LIVE restent. Aucun déploiement, fusion, DNS, modification boutique ou courriel TERMINÉ.

## 2026-12-09 — correction de courriel localisée (travail en cours, PR #4 draft)

Reprise exacte de la branche `taktak/pricing-language-20261207`, sans toucher à `main`, PR #3, domaine, DNS ou boutique existante. Accès Google Drive contrôlé : connecteur `google-drive` désactivé par l'administrateur (NOT_AVAILABLE); lecture/écriture Drive impossibles dans cette session. Les notes Drive déjà créées le 2026-12-06 restent liées plus haut, mais leur état actuel n'a pas pu être relu ni synchronisé.

Défaut identifié dans `scripts/privacy-email.mjs`: les deux messages de confirmation d'une rectification de courriel omettaient la langue du client, et le transport SMTP retombait donc toujours au français. Correction : récupérer `locale` du compte dans la requête PostgreSQL et le passer aux deux défis (ancienne et nouvelle boîte). Ajout de `scripts/privacy-email.test.mjs` (test unitaire des deux destinataires, côtés et langue) et intégration du test dans `npm test`. Le workflow PostgreSQL ajoute aussi une assertion de langue espagnole sur les deux défis.

Commits de cette passe : `d4e72be8` (claim WORKLOG), `06e3accb` (correction locale), `cb272ba3` (test unitaire), `d53a3043` (npm test), `b43ff20b` (assertion PostgreSQL), `7165f553` (déclenchement workflow d'intégration). GitHub Actions CI `48251585294`: journal vérifié, test Node 1/1 PASS, build 198 produits, check canonique 5 pages PASS, 16 requêtes HTTP locales PASS et comparaison du dossier `site/` PASS. Le workflow PostgreSQL #22 (`48251585412`) a échoué sur une fixture incohérente (compte basculé en français, test attendant espagnol); fixture corrigée. Le workflow #24 (`48251754474`) est ensuite SUCCESS, avec locale espagnole vérifiée sur les deux défis.

Aucune fusion ni publication. Restent : validation SMTP/DB en production (tests isolés), récupération d'accès à l'ancienne boîte, retry/expiration et autres tâches de la PR #4, arbitrages commerciaux, photos officielles, coordonnées/durée Loi 25, hôte Coolify/Contabo, sauvegarde/rollback et conflit du domaine `inntime.ca`. Aucun courriel TERMINÉ envoyé.

Prochaine action : poursuivre seulement les contrôles qui ne dépendent pas des arbitrages commerciaux; l'interface de rectification a depuis été ajoutée et testée en FR/EN/ES. Maintenir PR #4 en brouillon. Aucun déploiement, DNS, fusion ou contact externe sans autorisation explicite par item.

## 2026-12-09 — formulaire de rectification et parcours Chromium

Suite au correctif de langue : `scripts/privacy-client.js` fournit maintenant un formulaire de rectification FR/EN/ES, qui crée la demande authentifiée, saisit le nouveau courriel puis appelle `/api/privacy/email/start`; les deux boîtes reçoivent les liens et la page `/verify-email` confirme chaque jeton. L'asset généré `site/assets/privacy.js` a été synchronisé à la source.

Tests confirmés : PostgreSQL #24, run `48251754474` SUCCESS, y compris double confirmation, rejet du replay, garde de rétention et résolution unique; assertions de locale espagnole pour les deux boîtes. CI `48251941773` SUCCESS après synchronisation de l'asset; CI `48251987175` et `48252114357` SUCCESS, `npm test` et `git diff --exit-code -- site` verts. Le test unitaire de localisation est 1/1 PASS; build 198 produits, contrôle canonique 5 pages et smoke HTTP 16/16 PASS.

Parcours navigateur : le run #11 `48252114259` a passé le parcours FR de rectification mais échoué sur une assertion d'aide exécutée sur `/verify-email`; le run #13 `48252280763` a ensuite passé le parcours complet FR/EN/ES, desktop/mobile, SMTP STARTTLS local et double confirmation. Le run #8 antérieur a échoué dans son step groupé, sans diagnostic final utile.

Vérification publique en lecture seule le 2026-12-09 : `https://inntime.ca/` affiche toujours la boutique WooCommerce de gâteaux (« Cakes 1hr Delivery »), pas Pizza Inntime. Le domaine demeure revendiqué par le projet séparé cake-concierge. Aucune publication, modification DNS, fusion ou envoi réel n'a été faite.

Google Drive reste inaccessible : connecteur `google-drive` avec statut DISABLED_BY_ADMIN et installation NOT_AVAILABLE. Notes mises à jour dans GitHub seulement; synchronisation Drive impossible tant que l'administrateur ne réactive pas le connecteur. PR #4 reste draft. Domaine/serveur Coolify-Contabo, sauvegarde/rollback et arbitrages de marque/prix/coordonnées restent bloqués par Matt. Courriel TERMINÉ non envoyé.

## 2026-12-09 — diagnostic Chromium et correctif navigation

Run Chromium #11 `48252114259` : parcours FR signup et rectification double boîte PASS; l'assertion d'aide échouait car la page courante était `/verify-email`. Correctif : retour à l'accueil avant le contrôle aide. Workflow #13 `48252280763` a ensuite réussi les trois langues, desktop FR et mobile EN/ES. CI #276 `48252280894` SUCCESS.

## 2026-12-09 — parcours inscription/rectification validé en trois langues

Workflow Chromium/SMTP `48252280763` SUCCESS sur le commit source `6f627713`. Logs vérifiés : FR desktop 1440×900, EN et ES mobile 390×844; pour chacune des trois langues, SMTP STARTTLS local reçu, confirmation d'inscription HTTP 200, interface de confirmation PASS, session authentifiée et popup supprimée, formulaire de rectification envoyé, deux courriels (ancienne et nouvelle boîte) reçus et deux jetons confirmés, puis aide ouverte/fermée sans chevauchement. Les trois parcours finissent PASS. Le test SMTP utilise un serveur local isolé, pas un compte SMTP de production ni des destinataires externes.

CI `48252280894` SUCCESS après la correction de navigation du test. Tests de prix/catalogue, 198 fiches, 5 pages FR, 16 contrôles HTTP localhost, asset généré cohérent; test unitaire email 1/1. Intégration PostgreSQL `48251754474` SUCCESS, incluant double confirmation, replay, rétention et résolution unique. Le workflow navigateur ne prouve pas le fonctionnement SMTP/DB en production.

État de publication inchangé : PR #4 draft non fusionnée; PR #3 indépendante préservée; aucun déploiement/DNS, aucune commande ou paiement. Le site public `inntime.ca` sert encore WooCommerce gâteaux. Coolify/Contabo non accessibles depuis les connexions disponibles; pas de credentials/host/backup/rollback vérifiés. Google Drive `google-drive` toujours DISABLED_BY_ADMIN / NOT_AVAILABLE; notes GitHub à jour, synchronisation Drive impossible. Courriel TERMINÉ non envoyé car mission LIVE non achevée.

Prochaine étape exacte : Matt doit confirmer par écrit le domaine et dépôt cible (Pizza Inntime vs cake-concierge), l'hôte Coolify/Contabo et le plan de sauvegarde/restauration/rollback, puis les arbitrages commerciaux listés dans `docs/ETAT.md`; réactivation admin de Google Drive nécessaire pour la double écriture. Ne pas fusionner, déployer, changer DNS ou envoyer de communication externe avant les autorisations spécifiques prévues.


## 2026-12-09 — audit PR #4 et contrôle des accès (08:43 HNE)

Relecture effectuée des notes de référence GitHub sur la branche `taktak/pricing-language-20261207` : `AGENTS.md`, `docs/AGENT_HANDOFF.md`, `WORKLOG.md` et `docs/ETAT.md`. Les règles Matt restent applicables : pas de fusion, déploiement, DNS, paiement, commande ni communication externe sans autorisation distincte. PR #4 vers `main` demeure OPEN + DRAFT, non fusionnée, tête contrôlée `b0d2a51b88ae42e988d59c6bb72497f0c10fbaea`, 64 fichiers, 182 commits, 1 898 additions / 309 suppressions. Aucun avis de revue ni commentaire de revue GitHub n'est présent au moment du contrôle. Deux checks de build du commit de tête `48252485057` et `48252477798` sont COMPLETED/SUCCESS; état de statut combiné GitHub encore `pending` sans statut individuel publié. Les workflows antérieurs vérifiés restent verts : CI `48252280894`, navigateur/SMTP local `48252280763`, PostgreSQL `48251754474`. Ces résultats ne valident pas les services de production.

Accès : la recherche de plugin Google Drive confirme `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, non installé. Aucune fonction utilisateur ne permet de lever ce verrou administrateur; l'administrateur de l'espace doit réactiver le connecteur, puis le propriétaire doit reconnecter le compte si demandé. Aucun accès Coolify/Contabo ni identifiant/serveur vérifié n'est fourni par les connexions disponibles; la recherche d'intégration d'hébergement n'a retourné aucun connecteur Coolify/Contabo utilisable. Aucune session d'hébergement, sauvegarde, checksum, test de restauration ou rollback ne peut être attesté.

Matt doit fournir/valider par écrit : (1) attribution de `inntime.ca` à Pizza Inntime et dépôt cible, en réglant le conflit `cake-concierge`; (2) accès au projet/serveur Coolify et au compte Contabo ou un accès délégué vérifié; (3) fenêtre et permission d'opération après vérification d'une sauvegarde restaurable, checksum et procédure de rollback. Tant que ces éléments ne sont pas disponibles, ne pas fusionner ni déployer. Google Drive n'a pas pu être relu ni mis à jour; cette note est donc synchronisée uniquement dans GitHub, pas dans Drive. Aucun courriel TERMINÉ n'est envoyé puisque la mission LIVE n'est pas terminée.


2026-12-09 — Reprise 09:17 HNE. PR4 OPEN/DRAFT, mergeable, HEAD 94daad7cc793afbadebfa3aea148bf6130c2bdc0, CI push 48315534927 SUCCESS vérifiée. Relèves GitHub et Drive relues; Drive accessible en lecture, retard depuis be86f6b1. Formulaire FR/EN/ES et double confirmation SMTP STARTTLS isolée déjà documentés PASS 48252280763; PostgreSQL 48251754474 SUCCESS. Restent reconnexion après résolution, expiration/retry, récupération sans ancienne boîte avec vérification humaine, SMTP/DB production, photos 0/2, arbitrages commerciaux, domaine cake-concierge, Coolify/Contabo et sauvegarde/rollback. Concurrent Pizza Pizza : disponibilité par succursale, répétition, fidélité et suivi restent à intégrer sur données réelles. Aucun nouveau code, fusion, déploiement, paiement ni courriel. NON FINALISÉ.

2026-12-09 — Reprise 09:21. PR4 tête initiale 28ee57ae CI 48322277111 SUCCESS. Sept commits historiques 6 runs SUCCESS/5 FAILURE. 48252280763 job 148125354306 logs PASS localized dual-mailbox correction UI and confirmation fr/en/es, SMTP TLS isolé. 0bd1c776 autorise réémission après expiration avec nouveaux hashes et remise à zéro confirmations; non testé. Reconnexion après résolution, récupération humaine, photos, arbitrages, accès hébergement et LIVE restent. Aucun déploiement, fusion, DNS, paiement ni courriel TERMINÉ.

## 2026-12-09 — expiration/reissue et reconnexion
Tête précédente e19267b7 CI 48323074155/48323074145 SUCCESS. 7b9d7dc6 CI 48366589401/48366589436 SUCCESS; job 148527088310 PASS expired challenge rejected, reissue creates fresh tokens, old session revoked. 48252280763 SMTP/HTTPS correction double-mailbox UI fr/en/es PASS. Ajout passwordless login service bf055e7f, SMTP 91e479c5/2ec27816, endpoints c3542f64/45c80f55, client 6c70250a/3f741b8f; tests service reconnect et single-use token dans intégration, pas encore certifiés par run actuel. 4feb/3f741 CI failure uniquement git diff site mismatch, build pass; 9f3c833e sync déclenché. Récupération ancienne boîte : procédure humaine deux opérateurs décrite dans OLD_MAILBOX_RECOVERY.md, non automatisée ni certifiée. Photos Canva deux designs ont texte prix, 0/2 admissibles. Six exceptions commerciales sans modification; conflit domaine/hébergement bloque LIVE. Aucun déploiement, fusion, DNS, boutique, paiement ou courriel TERMINÉ.


## 2026-12-09 — reprise 12:54 HNE, expiration/retry/reconnexion certifiés en environnement isolé

Point documentaire 28ee57ae : CI push 48322277111 SUCCESS. PR #4 a progressé depuis; HEAD observé 3f741b8f0bfb6319871c5c62de61b5f3e187af31, OPEN/DRAFT. Workflow Signup integration 48367143716 SUCCESS (job 148529070565). Logs vérifiés : PostgreSQL 16 réel isolé, npm audit high PASS; jetons email expirés rejetés, réémission produit de nouveaux jetons, anciens jetons rejetés, confirmations anciennes/nouvelles uniques, résolution impossible avant double confirmation, garde de rétention, rectification, révocation de session existante et reconnexion passwordless avec nouveau lien à usage unique PASS. Le transport SMTP de ce test est un callback simulé; SMTP/DB de production non certifiés.

Le workflow build-check 48367143652 est FAILURE : npm test et smoke 16 contrôles locaux PASS, mais git diff --exit-code -- site échoue car site/assets/privacy.js et site/assets/verify.js diffèrent des sources/scripts de génération. Ne pas déclarer CI globale verte; synchroniser les assets générés puis relancer les contrôles.

Récupération de compte si ancienne boîte inaccessible : aucun contournement de la double confirmation n'est autorisé. Un parcours de récupération exige vérification d'identité par opérateur, décision auditée et contrôles de rétention; aucun flux de récupération alternatif LIVE n'est certifié. Ne pas changer l'adresse sans preuve indépendante.

Photos Canva existantes DAGS5jMYusE (bacon) et DAGT3QM8EBE (Red Velvet) : pages 940x788 inspectées via thumbnails; toujours non certifiées comme photos produit sans prix/mentions, aucun export ni publication. Deux photos approuvées sans prix : 0/2.

Production : domaine inntime.ca reste servi par boutique WooCommerce de gâteaux et conflit cake-concierge non résolu. Aucun accès Coolify/Contabo, sauvegarde/restore/rollback ni autorisation de bascule. Aucune fusion, DNS, déploiement, paiement ou communication externe. PR4 reste DRAFT.

Concurrent Pizza Pizza : locator public par succursale, commande répétée via profil mémorisé, Club 11-11 et suivi du temps garanti identifiés; aucune API/donnée autorisée Inntime pour les implémenter sans source. Référence publique : https://www.pizzapizza.ca/for-you/club-eleven-eleven-learn-more/ et application officielle Play Store. Pour Inntime, disponibilité par succursale, répétition, fidélité et suivi restent non implémentés.

Drive et GitHub mis à jour dans cette reprise; état global NON FINALISÉ.


2026-12-09 — addendum reprise 12:54 HNE : workflow .github/workflows/isolated-build-sync.yml touché par commit a6a1eaced8f1475664b0d6ef47a09128009373b3 pour déclencher la régénération de site/assets après changement source; aucun run push n'est encore retourné à la vérification immédiate. HEAD PR #4 désormais a6a1eaced8f1475664b0d6ef47a09128009373b3, 65 fichiers, 205 commits, toujours OPEN/DRAFT. Vérifier les runs du commit et le diff site avant de conclure. L'échec build-check 48367143652 reste le dernier résultat prouvé; aucune correction de synchronisation n'est encore certifiée.

## 2026-12-09 — expiration et reconnexion après rectification
PR4 tête initiale e19267b7; 7b9d7dc6 CI 48366589401 SUCCESS et intégration 48366589436 SUCCESS. Job 148527088310 prouve PASS expiration/reissue nouveaux jetons, anciens jetons invalides, ancienne session révoquée; PASS passwordless reconnect après rectification et jeton login à usage unique, callback SMTP simulé. bf055e7f/91e479c5/2ec27816/c3542f64/45c80f55/6c70250a/3f741b8f ajout service, SMTP, endpoints, UI reconnect. CI 4feb43cb/3f741b8f échouait uniquement git diff site; sync 48367397245 SUCCESS. CI tête a6a1eaced8f1475664b0d6ef47a09128009373b 48367574925 SUCCESS, sync 48367575089 encore en cours. 9f3c833e/814805f2 build diff corrigé par sync en cours. Récupération ancienne boîte : procédure humaine documentée, non automatisée; aucune récupération sans preuve indépendante. Canva 0/2 photos admissibles, deux créations textuelles contiennent prix/GT2024. Six exceptions menu vérifiées, prix officiels inchangés. Domaine cake shop / attribution, Coolify/Contabo et backup/rollback bloquent production; aucun déploiement. Aucun courriel TERMINÉ.

## 2026-12-09 — état vérifié final reprise 12:49
PR4 tête 73782b08, OPEN/DRAFT, non fusionnée. CI tête 48367700065 SUCCESS; sync 48367575089 SUCCESS. Intégration reconnexion/expiration 48366997136 SUCCESS avec logs PASS passwordless reconnect after email correction and single-use login token, expiration rejected/reissue fresh tokens/session revoked; SMTP callback simulated. Ancien mailbox inaccessible: seulement escalade humaine avec vérification d'identité et deux opérateurs, procédure documentée mais pas implémentée/testée. Nouveau login UI est codé, CI générale initiale 4feb/3f741 avait échoué sur assets générés, sync a réussi; aucun test Chromium du nouveau formulaire login. Aucun SMTP réel de reconnexion certifié. Photos officielles 0/2 admissibles (prix visibles dans texte des créations); six exceptions commerciales documentées. Conflit domaine non tranché, Coolify/Contabo, backup/rollback non disponibles; pas de preuves LIVE. Aucun déploiement/fusion/DNS/paiement ni courriel TERMINÉ.


## 2026-12-09 — vérification demandée CI 48315534927 / PR4 / LIVE (16:34 HNE)

Relecture des notes GitHub avant modification : `AGENTS.md`, `docs/AGENT_HANDOFF.md`, `docs/ETAT.md`, `WORKLOG.md`. Les consignes de Matt sont maintenues : aucun merge, changement DNS, déploiement, paiement, commande ou envoi externe sans autorisation spécifique. Google Drive revérifié via le répertoire des connecteurs : `google-drive` reste `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Réactivation réservée à l'administrateur de l'espace; lecture et écriture Drive non possibles dans cette session.

Run demandé `48315534927` : `ci`, commit `94daad7cc793afbadebfa3aea148bf6130c2bdc0`, terminé `SUCCESS` (updated 2026-12-09 13:44:04Z). Audit supplémentaire de la tête PR actuelle `cf030407ed12922a3c32e06e2568265e725fa6b0` : run `48367797307` `ci`, `COMPLETED/SUCCESS`. Statut combiné GitHub du commit actuel retourne `pending` avec zéro statut individuel; distinguer cela du résultat Actions vert ci-dessus et ne pas déclarer tous les contrôles GitHub verts.

PR #4 relue via l'API GitHub : `OPEN`, `DRAFT=true`, `merged=false`, base `main`; 65 fichiers modifiés (liste API également 65), 209 commits, tête `cf030407ed12922a3c32e06e2568265e725fa6b0`. Il ne s'agit plus de 64 fichiers comme à la vérification précédente. Requêtes de reviews et commentaires de discussion retournent toutes deux des listes vides (aucune review/commentaire actuellement visible). URL : https://github.com/takatakca/INNTIME.CA/pull/4. Pas de merge.

Vérification publique : ouverture directe de `https://inntime.ca/` via la source Web a échoué (site inaccessible par cette méthode). Recherche Web ciblée `site:inntime.ca` retourne encore la page d'accueil indexée comme `Cakes 1hr Delivery`, avec catalogue de gâteaux et panier WooCommerce; l'index indique un crawl le mois dernier, donc ce n'est pas une preuve HTTP fraîche du 9 décembre. La dernière preuve disponible confirme que le domaine n'est pas établi LIVE pour Pizza Inntime; l'état actuel doit rester « non vérifié en direct / pas de preuve LIVE Pizza Inntime ». Ne pas toucher à la boutique de gâteaux.

Aucune modification de production, DNS ou déploiement. Notes GitHub mises à jour dans cette reprise; notes Drive non modifiables tant que l'administrateur n'a pas réactivé le connecteur. Aucun courriel `TERMINÉ — Pizza Inntime` : le site n'est pas prouvé LIVE.

## 2026-12-09 — reprise 20:10 HNE
Tête initiale c2f70fde CI 48410779588 SUCCESS, PR4 draft non fusionnée. Drive relu. 2e71302c feedback login visible hors section masquée; 6c205d7c scénario SMTP TLS local après résolution administrative, HTTP200 login, session et replay400 FR/EN/ES; 06796f49 sélecteur statut correction; 3750ab76 sync. Tests nouveaux non certifiés. Récupération sans ancienne boîte demeure procédure humaine non implémentée, photos 0/2, arbitrages et domaine/hébergement/sauvegarde non résolus. Aucun changement production ni courriel TERMINÉ.


## 2026-12-09 — reprise 20:15 HNE — synchronisation, décision domaine et production

Relecture avant travail : PR #4 et notes GitHub (AGENT_HANDOFF, WORKLOG, ETAT) relues; journal Drive natif relu. PR #4 reste OPEN/DRAFT/non fusionnée, branche taktak/pricing-language-20261207, HEAD observé 8ec105aa29a10b910d571080e6ee6bc45131df34, 65 fichiers, 217 commits.

Synchronisation générée : workflow isolated-build-sync.yml contient les déclencheurs de rebuild pour privacy.js/verify.js et feedback reconnect. Le run CI 48446356215 sur le HEAD courant est COMPLETED/ACTION_REQUIRED; aucun job disponible à lire, donc aucun succès de synchronisation vérifiable. Run antérieur 48410779588 (sur c2f70fde, rapporté dans la relève 20:10) SUCCESS, mais ne certifie pas les nouveaux changements HEAD. Des notifications Gmail rapportent plusieurs échecs CI/Signup SMTP-browser de la branche, dont build-check, sans preuve qu'ils soient tous résolus. Ne pas annoncer la génération synchronisée tant que les checks requis ne sont pas exécutés et verts.

Expiration/retry/reconnexion : la dernière intégration PostgreSQL observée 48367143716 SUCCESS (logs 17:54Z) prouve expiration rejetée, réémission, anciens jetons invalides, double confirmation, révocation session et reconnexion passwordless par jeton unique; SMTP callback simulé. La reprise 20:10 rapporte en plus un test SMTP TLS local avec HTTP200/session/replay400 FR/EN/ES (6c205d7c), mais cette assertion n'a pas été relue indépendamment ici. Pas de SMTP réel ni DB production. Récupération si ancienne boîte inaccessible reste une procédure humaine, non implémentée/certifiée; ne pas contourner double confirmation.

Décision Matt : recherche Gmail directe from:matt@takatak.ca newer_than:1d = 0 message. Aucune décision écrite trouvée pour l'attribution de inntime.ca contre cake-concierge, l'hôte, les sauvegardes, le rollback ou les données commerciales. Aucun contact externe envoyé.

Alerte Wordfence reçue le 9 décembre à 23:09 UTC pour le site actuel Inntime (WordPress/WooCommerce de gâteaux) : Elementor Pro 4.3.0 → 4.4.3 à mettre à niveau; 15 problèmes existants réapparaissent. Ce site est la boutique existante protégée; ne pas effectuer de mise à jour ni de modification sans attribution/autorisation du propriétaire et plan de sauvegarde.

Photos Canva DAGS5jMYusE et DAGT3QM8EBE : les deux pages déjà inspectées ne sont pas certifiées comme photos produit officielles sans prix/mentions; 0/2. Aucune photo authentique approuvée nouvelle fournie, aucun export.

Production : conflit domaine inchangé; aucune décision ni preuve d'accès Coolify/Contabo, aucune sauvegarde/checksum/restauration/rollback. Domaine public pas certifié Pizza Inntime. Aucun DNS, merge, déploiement, commande ou paiement. Les tests locaux/CI ne sont pas une preuve LIVE.

Journaux GitHub et Drive mis à jour dans cette reprise. Statut global NON FINALISÉ; ne pas envoyer TERMINÉ.


## 2026-12-09 20:19 EST — décision de domaine confirmée; préparation LIVE poursuivie, publication bloquée

Matt, 2026-12-09 17:37: « (d) Pizza Inntime : avancer la mise en ligne, domaine confirmé par Matt, sans rien payer. »

Interprétation actuelle : Matt a confirmé `inntime.ca` comme domaine cible de Pizza Inntime dans ce dépôt `takatakca/INNTIME.CA`. L'ancien point « choix du domaine par Matt en attente » est donc supersédé. Cette décision n'est ni une preuve de sauvegarde/restauration, ni une preuve que l'hôte est prêt, ni une autorisation de payer, de modifier DNS, de fusionner ou de déployer un changement non vérifié.

Vérifications de cette reprise : PR #4 OPEN, DRAFT, UNMERGED; 65 fichiers, 219 commits avant les mises à jour documentaires, HEAD `732103383ac5a978b1b3d3ffbdfe24d9ee95e567`; aucune review ni commentaire. CI PR #48447151744 et push #48447144219 SUCCESS sur ce SHA; les deux jobs `build-check` ont exécuté `npm test` et `git diff --exit-code -- site` avec succès. Le statut combiné GitHub ne retourne aucun contexte. La PR ne contient aucun workflow de déploiement de production dans sa liste de fichiers modifiés.

Le domaine public n'est pas certifié Pizza Inntime : la lecture HTTP directe via l'accès Web n'a pas abouti; l'index public disponible, exploré le mois dernier, montre encore l'ancienne boutique WooCommerce de gâteaux. Le dépôt privé `takatakca/cake-concierge` existe et son README revendique également `https://inntime.ca`; il décrit un déploiement Cloudflare manuel, désactivé par défaut et conditionné à des variables/secrets/environnement approuvés. Aucun accès Coolify/Contabo/SSH ou tableau de bord DNS/hébergement n'est disponible via les outils de cette session. La sauvegarde avec checksum, restauration testée et rollback de l'actuelle boutique n'est pas prouvée. Ne pas modifier `cake-concierge`, WordPress/WooCommerce ou l'hébergement existant.

Google Drive a été recontrôlé via le répertoire de plugins : `google-drive` = `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Les notes Drive n'ont donc pas pu être relues ni synchronisées; seul un administrateur de l'espace peut réactiver l'intégration.

Aucune dépense, aucun paiement, aucun changement DNS, aucun merge, aucun déploiement, aucun changement à la boutique de gâteaux et aucun email TERMINÉ. Les données commerciales non résolues (courriel de marque, horaires/adresses conflictuels, exceptions de prix, visuels approuvés) demeurent des points de validation avant certification. Prochaine étape bloquante : obtenir accès/confirmation de l'hôte, un backup restaurable et un rollback vérifié; ensuite préparer une publication statique non destructive sur une cible approuvée, tester cette cible, puis seulement envisager le cutover après approbations spécifiques.


## 2026-12-09 20:19 EST — contrôle après mises à jour documentaires

Les trois notes GitHub ont été écrites et relues : `docs/AGENT_HANDOFF.md`, `WORKLOG.md`, `docs/DEPLOYMENT.md`. Les commits documentaires successifs sont `179396642b71bf9e84a92031b63421b69355784a`, `9c580d9471556996e54b9800bd10ce31efb67024` et `feae15fa162762adc6ee923a6bd467c256218ab7`. Après ces écritures, PR #4 reste OPEN/DRAFT/UNMERGED; HEAD `feae15fa162762adc6ee923a6bd467c256218ab7`, 66 fichiers, 222 commits, zéro review et zéro commentaire. La nouvelle exécution push `48447678081` a terminé SUCCESS; job `build-check`, étapes `npm test` et vérification que `site/` correspond au build toutes deux SUCCESS. Aucun run `pull_request` n'est encore retourné pour ce dernier SHA; aucun contexte de statut combiné distinct. Cette réussite reste une preuve CI seulement, pas LIVE.

Drive reste inaccessible (`DISABLED_BY_ADMIN` / `NOT_AVAILABLE`). Aucun paiement, merge, DNS, déploiement ou email TERMINÉ. Statut : NON FINALISÉ / publication bloquée par absence d'accès hébergement, backup/restauration/rollback vérifiés et preuve LIVE.


## 2026-12-09 20:20 EST — dernière vérification du build source

Après les mises à jour de continuité précédentes, le HEAD contrôlé `cedd381a2e6ffbeb88870397cfc3842c5f144a89` (PR #4 : 66 fichiers, 224 commits, OPEN/DRAFT/UNMERGED) a aussi passé l'exécution push CI `48447739894` : job `build-check`, `npm test` SUCCESS et contrôle `site/` identique au build SUCCESS. Aucun run PR distinct ni contexte de statut combiné pour ce SHA. Ce résultat vérifie le build statique, pas l'hébergement réel. Les mises à jour documentaires finales ci-dessous sont des modifications Markdown seulement; aucun code du site ni artefact `site/` n'a été changé.

Décision Matt du 9 décembre 17:37 confirmée : `inntime.ca` est le domaine cible Pizza Inntime, sans dépense. La mise en production demeure bloquée : accès hébergement/DNS absent, sauvegarde/restauration/rollback non prouvés, ancien storefront WooCommerce visible dans l'index public disponible et dépôt privé `cake-concierge` qui revendique encore le hostname. Drive demeure `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`. Aucun merge, DNS, déploiement, paiement, modification cake-shop ou email TERMINÉ.


## 2026-12-10 01:36 EST — relance finale LIVE, contrôle en lecture seule

Décision Matt confirmée : `inntime.ca` est le domaine cible Pizza Inntime. PR #4 vérifiée à nouveau : OPEN, DRAFT, UNMERGED, branche `taktak/pricing-language-20261207`, HEAD `f09f4685f0b14f17dedf26c9775289a0fceb2b76`, 68 fichiers, 229 commits; 0 reviews et 0 commentaires à la vérification. Aucun merge n'a été fait.

CI du HEAD `f09f4685f0b14f17dedf26c9775289a0fceb2b76` : run push `48488804554` terminé SUCCESS; job `build-check`, `npm test` SUCCESS et comparaison `site/`/build SUCCESS. Run push `48488804459` (intégration PostgreSQL/SMTP) était encore IN_PROGRESS au dernier contrôle; conteneurs en initialisation, aucune conclusion à annoncer. Aucun run pull_request n'a été retourné et le statut combiné ne présente aucun contexte. CI = vérification du build/test, pas preuve de déploiement.

Contrôle public du 10 décembre : ouverture directe de `https://inntime.ca/` inaccessible depuis l'outil Web; résultat indexé le mois dernier affiche encore l'ancienne boutique WooCommerce de gâteaux (produits Strawberry Shortcake, panier et commande de gâteaux). Source : recherche Web `turn963394search0`; ce résultat est un instantané ancien et ne constitue pas un test HTTP frais. L'URL directe a retourné une erreur d'accès `turn963394view0`. Donc Pizza Inntime NON vérifié LIVE.

Drive : intégration `google-drive` contrôlée à nouveau, statut `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; notes Drive impossibles à relire ou modifier. Seul l'administrateur de l'espace peut réactiver l'accès. Aucun contenu Drive n'est prétendu synchronisé.

Barrières inchangées : pas d'accès vérifié Coolify/Contabo/SSH/DNS; aucune sauvegarde checksum, restauration testée ou procédure rollback prouvée; le dépôt privé `cake-concierge` revendique aussi le hostname. Ne pas toucher à WordPress/WooCommerce, au dépôt cake-concierge ou au DNS. Pas de paiement, signature, merge ou déploiement sans sauvegarde/restauration/rollback et cible d'hébergement confirmés. Pas d'email « TERMINÉ » tant que le domaine réel ne sert pas le site et que tous les contrôles LIVE ne sont pas réussis.

Prochaines conditions pour Matt : fournir accès hébergement non payant et confirmation de l'origine actuelle du domaine; produire une sauvegarde vérifiable de la boutique existante et réussir un test de restauration isolé + rollback; résoudre le conflit de propriété/configuration entre les deux dépôts; fournir validation des données métier manquantes et autoriser explicitement une cible de préproduction isolée. Statut global : NON FINALISÉ / LIVE BLOQUÉ.


## 2026-12-10 01:42 EST — diagnostic CI et correction du scénario de récupération

PR #4 relue : OPEN/DRAFT/UNMERGED, HEAD observé `f048949d4d7e213cd5d0f3a491d96772b1ebb946`, 68 fichiers, 234 commits, mergeable=false, aucune review ni commentaire. Le HEAD a évolué pendant la session; toujours re-fetch avant toute autre écriture.

Sur le HEAD précédent `f09f4685f0b14f17dedf26c9775289a0fceb2b76`, build run 48488804554 SUCCESS (npm test + parité site). Intégration run 48488804459 FAILURE : le scénario de récupération mailbox a levé `ReferenceError: secondOperatorToken is not defined` après le test de rejet du doublon du premier opérateur. Les tests antérieurs dans le job avaient passé (PostgreSQL, export, correction double boîte, reconnexion), mais le job complet n'est pas vert.

Correction poussée dans `.github/workflows/signup-integration.yml` : création et insertion d'un second opérateur avec un jeton distinct avant l'approbation 2. Commit de correction `f048949d4d7e213cd5d0f3a491d96772b1ebb946`. Aucun code de production ni boutique existante modifié. À la vérification immédiate, aucun run push/pull_request n'était encore retourné pour ce nouveau HEAD; ne pas annoncer la correction comme testée avant nouvelle CI verte.

Production toujours NON LIVE : ouverture directe https://inntime.ca/ inaccessible via Web; résultat indexé le mois dernier affiche WooCommerce de gâteaux (source turn963394search0, cache ancien seulement). Aucun test LIVE frais ne confirme Pizza Inntime. Pas d'accès Coolify/Contabo/SSH/DNS; sauvegarde checksum, restauration et rollback non prouvés; cake-concierge revendique aussi le hostname. Aucune modification DNS, aucun merge, aucun déploiement, aucun paiement/signature et aucune intervention sur WooCommerce.

Drive contrôlé : google-drive DISABLED_BY_ADMIN, installation NOT_AVAILABLE, installed=false; notes Drive impossibles à relire/écrire. Statut NON FINALISÉ. Email TERMINÉ non envoyé. Conditions Matt : accès d'hébergement et cible isolée, backup + restauration + rollback vérifiés, arbitrage entre dépôts/hostname, validations métier et autorisation de publication distincte.


## 2026-12-10 01:45 EST — correction du doublon dans le test de récupération, CI relancée

Le run d'intégration 48488921142 a échoué immédiatement à la compilation du script inline : `SyntaxError: Identifier 'secondOperatorToken' has already been declared`. La modification précédente avait été appliquée alors qu'une autre mise à jour concurrente avait déjà ajouté le même opérateur; le workflow contenait donc deux déclarations identiques. Le doublon a été retiré, en conservant exactement un second opérateur distinct pour la seconde approbation. Correction sur le HEAD `a78f8d8e1a9aed561905714997e25b45afd3ec29`.

Nouvelle CI push déclenchée pour ce HEAD : build run `48489000447` et intégration run `48489000505`; les deux étaient encore IN_PROGRESS/initialisation lors de la mise à jour. Le build précédent `48488921160` était SUCCESS (npm test + parité site), mais le job d'intégration de ce précédent run avait échoué sur la déclaration dupliquée. Aucun run PR dédié n'est retourné. Ne pas déclarer CI entièrement verte avant conclusion du nouveau run d'intégration.

PR #4 toujours OPEN/DRAFT/UNMERGED, HEAD observé `a78f8d8e1a9aed561905714997e25b45afd3ec29`, 68 fichiers, 239 commits, mergeable=false. Aucun merge ni déploiement.

Production : toujours pas de preuve Pizza Inntime LIVE; accès Web direct au hostname inaccessible et l'index ancien montre la boutique de gâteaux. Aucun accès hébergement/DNS/SSH, aucune sauvegarde restaurable ni rollback testé; cake-concierge revendique aussi le domaine. Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE; aucun accès aux notes Drive. Pas de dépense, signature, DNS, déploiement, modification de la boutique ou courriel TERMINÉ.


## 2026-12-10 01:34–01:43 EST — reprise, reconnexion et blocages LIVE
PR #4 HEAD final de code à cette note : 4e5836b794182f9fa2842218407b3d8459925e10, OPEN/DRAFT/UNMERGED. CI push 48489292560 SUCCESS. Signup integration 48489292563 était encore IN_PROGRESS au dernier contrôle; logs 404 BlobNotFound, ne pas déclarer test final PASS. Précédent run 48488904459 FAILURE car deuxième opérateur non déclaré; 48488911578 FAILURE SyntaxError double déclaration; corrigés dans 38d5d7af puis 6d3cb586. 48489180286 SUCCESS prouve tests PostgreSQL de récupération ancienne boîte à deux opérateurs, référence de preuve, revue de conservation, révocation des sessions; SMTP callback simulé. Test supplémentaire ajouté dans 4e5836b7 pour reconnexion passwordless à l'adresse récupérée; run 48489292563 en cours. SMTP TLS réel local après rectification FR/EN/ES prouvé antérieurement par 48446302805 (réception, HTTP200, double confirmation, reconnexion et replay rejeté); cela reste isolé, non SMTP fournisseur production.
Domaine : note de déploiement rapporte citation Matt 2026-12-09 17:37 confirmant domaine cible Pizza Inntime sans dépense. Mais README cake-concierge revendique aussi https://inntime.ca et workflow cake-concierge exige INNTIME_DOMAIN_OWNER_DECISION='cake-concierge', contradiction avec la décision Pizza Inntime; ne pas modifier gate ni domaine sans résolution explicite. Gmail recherche from:matt@takatak.ca newer_than:7d n'a retourné aucun message.
Canva DAGS5jMYusE et DAGT3QM8EBE : métadonnées et texte récupérés; bacon 18 et gâteau Red Velvet contiennent prix/nombres, mention GT2024 et adresse; URLs thumbnails inaccessibles pour rendu visuel. 0/2 certifiables sans prix, ne pas publier. Catalogue 6 exceptions documentées, aucun prix modifié; décisions propriétaire requises sur 3 écarts, bols ×1,40 documentés. Téléphone/horaires/adresses selon COMPANY-INFORMATION, conflits par emplacement à résoudre avec données primaires.
LIVE : ouverture web https://inntime.ca/ inaccessible; aucune preuve publique Pizza Inntime. cake-concierge README précise que l'app et storefront publié ne sont pas confirmés sur même pipeline; deploy Cloudflare désactivé par défaut, paiements live non vérifiés, OAuth, Supabase, Stripe/webhooks, Uber Direct, sauvegarde/restauration/rollback et hôte Coolify/Contabo non certifiés. Ne pas modifier WooCommerce existant, ne pas déployer, DNS, merge, paiement ou courriel TERMINÉ.
Drive : notes maîtresses lues via recherche; statut administratif antérieur indique DISABLED_BY_ADMIN/NOT_AVAILABLE. Tentative de mise à jour Drive à confirmer; si refusée, conserver cette note et signaler admin gate.

## 2026-12-10 01:46 EST — résultat final du test de récupération
Signup integration 48489292563 SUCCESS, job 148955925212. Logs PASS old-mailbox recovery requires two distinct operators, evidence reference, retention review and revokes old sessions; PASS passwordless reconnect to recovered mailbox after two-operator recovery (SMTP callback simulated). CI générale 48489292560 SUCCESS sur code 4e5836b7; CI documentaire 48489386072 SUCCESS sur note précédente 62b83e68. PR4 reste OPEN/DRAFT/UNMERGED. Le test démontre le workflow de code avec opérateurs synthétiques et référence d'exemple; il ne prouve pas l'identité réelle d'un client ni provisionnement opérateurs production. Notifications/récupération assistée réelle, photos, données commerciales arbitrées, contradiction deploy-gate cake-concierge vs décision domaine Pizza Inntime, accès hôte, backup/restore/rollback et LIVE restent bloquants. Drive écrit. Aucun merge/deploy/DNS/paiement/email TERMINÉ.


## 2026-12-10 01:45–02:00 EST — vérification sans relance du workflow bloqué

Relecture préalable des journaux GitHub (AGENT_HANDOFF, WORKLOG, DECISIONS, ETAT) et du journal Google Drive effectuée. PR #4 est OPEN/DRAFT/UNMERGED, branche taktak/pricing-language-20261207, HEAD `a0b4eaa7f978cfaa69307c1db49043419c5f1173`, 68 fichiers, 247 commits.

Le workflow 48446356215 ACTION_REQUIRED n'a PAS été redemandé, approuvé ou relancé, conformément à l'instruction explicite. Les checks automatiques distincts les plus récents du HEAD courant sont verts : push CI 48489439724 SUCCESS (job build-check; npm test et parité du dossier site/ SUCCESS) et PR CI 48489446857 SUCCESS (mêmes deux étapes SUCCESS). Vérification directe des blobs GitHub : `scripts/privacy-client.js` SHA `693d3013281307c19edfa780ee85def781aaef11` = `site/assets/privacy.js` SHA identique; `scripts/verify-client.js` SHA `ee80e7ea30c87d85bcc67411896ebfe663a9e430` = `site/assets/verify.js` SHA identique. Les deux assets générés sont donc byte-identiques aux sources sur la branche actuelle.

Récupération sécurisée : l'intégration 48489292563 SUCCESS (rapport de fin 01:46 EST) démontre, sur PostgreSQL isolé et opérateurs synthétiques, deux opérateurs distincts, référence de preuve, revue de rétention, révocation des anciennes sessions et reconnexion passwordless à la boîte récupérée. Le callback SMTP de ce scénario est simulé; cela ne constitue pas une validation de deux opérateurs humains réellement provisionnés, d'identité client réelle, ni SMTP/DB production. Procédure humaine en production non certifiée.

Photos : recherche Canva additionnelle sur les designs Inntime/Pizza (Pizza Slice, Pizza 8/10/12/14, promo) et inspection des métadonnées/pages. Les miniatures n'ont pas pu être ouvertes dans un format permettant de vérifier les pixels; les anciens designs bacon 18 et Red Velvet comportent prix/nombres/GT2024/adresse selon le texte extrait. Aucun élément ne peut être certifié comme photo officielle authentique, propre et approuvée sans prix ni texte. État 0/2. Aucun export ni publication.

Domaine/décision : Gmail `from:matt@takatak.ca` depuis le 8 décembre et recherche dédiée domaine/INNTIME n'ont trouvé aucune réponse directe de Matt. Les notes GitHub contiennent un rapport secondaire citant Matt le 9 décembre 17:37 comme ayant nommé Pizza Inntime, mais `docs/DECISIONS.md` dit toujours que le hostname est contesté et doit être explicitement attribué avant déploiement. Le README et workflow de `takatakca/cake-concierge` revendiquent aussi inntime.ca; le gate deploy exige `INNTIME_DOMAIN_OWNER_DECISION='cake-concierge'`, en contradiction avec le rapport secondaire Pizza Inntime. Ne pas modifier ce gate ni trancher la propriété à la place de Matt.

Production : ouverture directe de https://inntime.ca/ non accessible via l'outil Web; résultat public indexé disponible (crawl ancien) montre encore WooCommerce gâteaux, pas Pizza Inntime. README cake-concierge précise que son app GitHub et le storefront publié ne sont pas confirmés comme ayant le même pipeline; déploiement Cloudflare off par défaut, Stripe live, webhooks, OAuth, Supabase, courier et DB non certifiés. Coolify/Contabo/SSH/DNS, backup checksum, restauration et rollback non disponibles/vérifiés. Aucun test LIVE frais, aucune commande/paiement. Ne pas toucher au storefront de gâteaux.

Courriel : recherche Gmail retrouve déjà un message `TERMINÉ — Inntime` envoyé à takatak@muse.ai le 10 décembre à 01:07 EST par une exécution précédente. Son corps dit explicitement que rien n'est LIVE et liste les décisions manquantes. Aucun nouveau courriel n'est envoyé ici : mission non finalisée et éviter doublon/prématuré.

Aucun merge, déploiement, DNS, paiement, accès Firecrawl ou autorisation workflow demandé. Statut NON FINALISÉ. Prochaine étape exacte : obtenir de Matt une décision écrite et non contradictoire qui règle la propriété/valeur du gate `INNTIME_DOMAIN_OWNER_DECISION`, le dépôt canonique et la cible d'hébergement, ainsi que l'accès backup/restore/rollback; puis faire certifier deux vraies photos approuvées et les opérateurs humains avant toute publication.


## 2026-12-10 06:49 HNE — audit documentaire ciblé
Journaux GitHub et Drive relus. PR4 HEAD initial b5627dd80e3b720e47ceaaf32c1cfa87443e8f1f, DRAFT non fusionnée; CI push 48490252977 SUCCESS. Gmail from:matt@takatak.ca after:2026/12/09 : zéro résultat. DECISIONS.md maintient attribution contestée; note secondaire Matt 17:37 en faveur Pizza Inntime, mais gate cake-concierge exige toujours INNTIME_DOMAIN_OWNER_DECISION=cake-concierge. Nouveau document Drive relu 1gjh3LhweR96GkZKc4xMWbyitrO9AQwDh6NzFDleUfoQ : plan clone PR3, 11 articles Clover à créer sur poste autorisé, photos/logo et bascule avec sauvegarde; ne constitue pas décision primaire levant le conflit. Aucun choix de dépôt ou domaine. Canva recherche 0INN : 30 résultats dont bacon et Red Velvet, aucune nouvelle preuve visuelle de photo officielle sans prix; 0/2 certifiées. Hébergement : preuve primaire Gmail Contabo ticket 16240531435, message 1a1af83d2b8dc2ab du 6 novembre : ticket fermé, non réouvrable; le 3 novembre fournisseur confirme VM en marche et routage, mais ne garantit pas intégrité des données restaurées. Sauvegarde historique du 30 octobre 59,43 Go mentionnée dans le fil, aucune preuve de lien avec Inntime ni checksum/restauration applicative/rollback actuels. Aucun accès hôte vérifié. Prochaine étape : obtenir décision primaire Matt sur domaine/dépôt/gate, inventaire sauvegarde spécifique Inntime et restauration isolée, fichiers photo originaux approuvés. Aucun merge, DNS, déploiement, paiement, relance workflow bloqué ni Firecrawl. Audit ciblé terminé, projet NON FINALISÉ; rapport de reprise demandé par utilisateur à Muse, sans prétendre LIVE.


## 2026-12-10 06:50 HNE — reprise ciblée
HEAD initial ac33a4b60ebeb1ea73406b49092bc10a2caef6d5, PR4 draft, CI 48539394311 SUCCESS. Gmail recherches ciblées Matt/plevesquemtl et Contabo depuis 9 décembre : zéro résultat; gate cake-concierge inchangé. Drive notes 1gjh3LhweR96GkZKc4xMWbyitrO9AQwDh6NzFDleUfoQ : 11 articles Clover à créer, 3 promos téléphone seulement, 3 bols exclus du menu en ligne, Oréo 7,99 maintenu, variantes sous-marins 14 po et orthographe propriétaire en attente, logo bibliothèque ChatGPT non vérifié. Directives du clone PR3 à réconcilier avec PR4 sans modifier prix. Canva recherche Inntime sans prix : 30 résultats non pertinents, aucune nouvelle photo certifiée, 0/2. Aucun accès hébergement ni preuve backup/restauration/rollback nouvelle. Aucun merge, DNS, déploiement, paiement. Audit demandé terminé, projet NON FINALISÉ; rapport de reprise à Muse uniquement, pas déclaration LIVE.


## 2026-12-10 11:27 HNE — réconciliation PR3/PR4
PR3 ddaf3ca1 CI push 48589726497 SUCCESS (CI générale uniquement), PR4 e1cd15ec CI 48539475395 SUCCESS, deux brouillons. PR3 body et CLONE_ETAT rapportent décision Matt clone canonique/inntime.ca, source secondaire concordante Drive, mais aucune nouvelle réponse primaire Gmail ciblée et gate cake-concierge non réconcilié. PR3 takeout-promos.ts contient 3 promos téléphone seulement 16,99/40,99/59,99, pickup uniquement; PR4 data/menu.json contient les mêmes prix base mais aussi livraison et trois bols à exclure de la présentation en ligne. Les 11 articles et prix de base correspondent 11/11 dans PR4; snapshot Clover PR3 178 articles daté 29 octobre, 0/11 noms exacts; aucune preuve de création récente. Browser list tabs aucun Clover ni hôte autorisé visible, arrêt sans authentification. Logo bibliothèque ChatGPT et photos recherchés via Library images, aucun résultat pertinent; Drive logo ancien non approuvé, photos 0/2. Recherche Drive backup/rollback/restauration Inntime aucun résultat; aucune nouvelle preuve. Aucun prix/code commercial modifié, aucune fusion/DNS/deploy/achat. Prochaine étape: snapshot frais depuis poste autorisé, réconciliation canonique avec protection boutique, preuve primaire gate/hôte, backup restauré et médias approuvés. Audit terminé, projet NON FINALISÉ; seul email rapport Muse autorisé.
