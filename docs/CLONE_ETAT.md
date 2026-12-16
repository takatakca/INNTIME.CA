# État du projet inntime.ca — clone de pppmtl.com

Mis à jour : 2026-12-14 — checkpoint de relève, signé ChatGPT

## 2026-12-14 — reprise indépendante et état frais

Le chantier DroneAir a été laissé à son autre fil après détection de la PR documentaire #14 ouverte le 14 décembre à 08:15 HNE et d'un audit encore en cours. Le projet indépendant retenu pour cette relève est `takatakca/INNTIME.CA`, PR #3, branche `claude/build-inntime-site`.

### Corrections sur le candidat PR #3
- Commit `8f9037379cc34a381730b2f337b6ee87cc2ca9fb` : `pppTenantId()` ne choisit plus silencieusement `pppmtl`. Une variable `PPP_TENANT_ID` absente ou vide provoque une erreur explicite; `.env.example` la marque obligatoire; trois tests couvrent l'absence, la valeur blanche et la valeur explicite.
- Commit `4261895aaf8b49af3605ae484cc78cf349af48fa` : la page de confidentialité du clone identifie désormais le site Pizza Inntime plutôt que « MontrealHub », en FR/EN. La date affichée est actualisée. Cette page reste un brouillon candidat et doit être relue juridiquement avant toute publication.
- Le présent commit aligne le README racine et les documents de relève sur la décision de Matt : le clone est la ligne canonique; le site statique racine est une archive.

### Vérification publique fraîche
Le 14 décembre, `https://inntime.ca/` renvoie au lecteur public une page intitulée INNTIME avec « Cakes 1hr Delivery 7 days a week », panier et produits de gâteaux (« Strawberry Shortcake », « White Chocolate Brownie », « Vanilla Crepe »). C'est toujours la boutique WooCommerce de gâteaux, pas Pizza Inntime. `/healthz` et `www.inntime.ca` n'ont pas été accessibles via le lecteur; aucun statut HTTP/DNS n'est inféré de ces erreurs d'outil.

### CI
- Clone pppmtl CI sur le commit de code `f22bb75dfff092acdfc28f90be29f8088c02f43f` : run [49298989241](https://github.com/takatakca/INNTIME.CA/actions/runs/49298989241) SUCCESS (typecheck, lint, tests, build et PostgreSQL tenant-isolation).
- CI générale : run [49298989072](https://github.com/takatakca/INNTIME.CA/actions/runs/49298989072) SUCCESS; push run [49298969418](https://github.com/takatakca/INNTIME.CA/actions/runs/49298969418) SUCCESS.
- Ces runs certifient le code du candidat; ils ne constituent pas une preuve LIVE.

### Blocages de production — NO-GO
1. Cible Coolify/Contabo de l'application Pizza Inntime non identifiée et non vérifiée en lecture seule.
2. Sauvegarde spécifique de la boutique WooCommerce, checksum, restauration isolée et retour arrière non prouvés.
3. Mapping `PPP_TENANT_ID` vers le tenant exact, base cible, version PostgreSQL et rôle limité non fournis; aucune connexion à la base de production.
4. Les associations Clover des neuf fiches restantes ne sont pas certifiées; le snapshot Clover du dépôt date du 29 octobre 2026. Aucun accès marchand/écriture Clover effectué.
5. Le contenu légal de la page de confidentialité, les textes secondaires, le logo officiel et les photos originales restent à valider avant publication.

Aucun merge, déploiement, changement DNS, achat, paiement, commande, courriel, SMS, accès protégé ou modification de données de production n'a été effectué. PR #3 reste DRAFT/non fusionnée. Verdict : **NO-GO LIVE**.


## Méthode
Copie de la base de code `takatakca/pppmtl` (TanStack Start, Clover, PostgreSQL, i18n fr/en/es), puis changement de : logo, nom (« Pizza Inntime »), textes de marque, menu et données. La plateforme est ramenée à UNE marque (`inntime`, domaine inntime.ca) ; les autres marques de franchise, les pages « marques », « carrières », « franchise », « connect » et « around-the-web » sont retirées.

## Vérifié (commandes exécutées le 2026-12-06)
- `bunx tsc --noEmit` : 0 erreur.
- `bunx vitest run` : 275 réussis, 14 ignorés (tests PostgreSQL), 0 échec.
- `NITRO_PRESET=node-server bun run build` : OK ; serveur local sondé avec l'en-tête Host `inntime.ca`.
- Données canoniques en code et testées : tél. 450-999-4999 ; NDG 6280 av. Somerled ; Saint-Léonard 5839 rue Jean-Talon E ; 11 h–23 h ; aucun « 6284 / O'Crêpe » ; aucun « 16 h–3 h » ; langue par défaut français ; mot « breuvage ».
- Numéro de commande client : préfixe `INN-`.

## NON fait / blocages (à trancher par Matt — rien d'inventé)
1. **Logo** : aucun fichier de logo Inntime trouvé dans le Drive. Un logo-texte généré (`src/components/brand/brand-mark.ts`) sert de logo/favicon en attendant l'artwork officiel.
2. **Photos réelles Inntime** : absentes. Les photos de la devanture et de l'équipe PPP ont été retirées. Les photos de plats restantes (`src/assets/*`, `public/menu/clover/*`) viennent du clone/Clover : leur origine « photos réelles Inntime » n'est pas vérifiée.
3. **Prix** : les prix du catalogue généré sont ceux du registre Clover (déjà « plateforme » = affiche × 1,20). Le **ramassage × 1,15**, **DUO +2,50 $ (breuvage seulement)**, **TRIO +5 $**, **COMBO +7 $ (plats principaux seulement)** et **Bol Choix du Chef × 1,40** ne sont PAS appliqués par le code : le serveur reprend les prix de Clover. À implémenter ou à régler dans Clover. Écart de noms Clover vs catalogue v3 non rapproché fiche par fiche.
4. **Heures NDG** : conflit de sources (fiche Drive 16 h–3 h ; DoorDash 11 h–22 h 40). Le site applique 11 h–23 h (directive de Matt).
5. **Code postal Hochelaga** : H1W 3E4 (issue #1, README) vs H1W 2E6 (COMPANY-INFORMATION.md). Le code applique H1W 3E4. Heures Hochelaga non approuvées : non publiées.
6. **Courriel de marque** inntime.ca@gmail.com : présumé, non confirmé ; `public/privacy.html` pointe encore vers support@takatak.ca (courriel du groupe).
7. **Réseaux sociaux, fiche Google, Uber Eats, Skip** : aucun lien confirmé → masqués (valeurs `null`). DoorDash NDG seul lien connu.
8. **Alerte fraude « appel en cours »** : snippet non fourni, rien inventé.
9. **Textes** : les pages secondaires du clone (FAQ, aide, légal, rewards) ont subi un renommage automatique PPP → Pizza Inntime ; une relecture humaine texte par texte reste à faire. `/offers` et `/rewards` reprennent la mécanique PPP : les offres/récompenses réelles d'Inntime ne sont pas documentées.
10. **Déploiement** : non fait (Coolify/Contabo, ticket 16240531435). Aucun achat, aucun envoi externe. Le site n'est donc PAS « LIVE ».
11. Catalogue v3 : en-tête 199 fiches, 198 réelles (Desserts 16 au lieu de 17).

## Concurrent analysé
Voir `docs/CLONE_CONCURRENT.md`.


## 2026-12-10 — décisions de Matt (réponses à l'avis « TERMINÉ — Inntime »)

- **Ligne canonique : le clone, à grandeur.** Copie de PPPMTL.com : même menu complet, mêmes prix, même caisse Clover, mêmes adresses. Noms de marques = noms de marketing enregistrés ; opérations identiques.
- **Mise en ligne : OUI** (inntime.ca confirmé, sans redemander). Fusion PR #3 : `mergeable_state: clean`, CI verte sur `49214f7`, mais API 405 (brouillon) — passer « ready for review » puis fusionner (session PC ÉCRAN 10).
- **Logo : RETROUVÉ en Drive** — dossier « Pizza Inntime », « Logo Pizza Inntime.png » (77 Ko, modifié 2026-12-08 00:56). La mention « aucun fichier de logo trouvé » ci-dessus (blocage nº 1) est périmée. Le logo-texte généré reste temporaire ; les vraies photos Inntime restent à récupérer (Canva / Drive, dossier de la marque).
- **Opérateur : Matthieu Wallace Barnard (Matt)** — à appliquer aux champs opérateur/légal du clone. (REQ : Pierre Lévesque, président — divergence préservée.)
- **Heures NDG : 11 h–23 h** (directive de Matt). **Hochelaga : H1W 3E4** appliqué.
- **Écart Clover rapproché fiche par fiche le 2026-12-10** (blocage nº 3 — voir `docs/CLOVER_ECART_2026-12-10.md`) : snapshot Clover 2026-10-29 = 178 articles ; catalogue v3 = 198 fiches ; communs 168. 30 fiches v3 absentes de Clover (16 = variantes 7"/14" des 8 sous-marins présents sans taille ; hors variantes : 3 promos emporter, 2 gâteaux entiers, 2 brochettes, 7 extras). Menu du clone : 167 articles, 145 communs avec v3 ; 53 fiches v3 absentes du clone, dont 25 hors variantes (Bols Choix du Chef ×3, Combos Promo #3/#4/A/B/C ×5, 2x Pizza ×3, brochettes ×2, gâteaux entiers ×2, promos emporter ×3, extras ×7). Le menu du clone n'est PAS complet aujourd'hui. Le snapshot Clover date du 2026-10-29 — un registre Clover plus récent peut différer. Le clone sert aussi 2 articles marqués indisponibles dans Clover (Cheesecake CHOCOLAT CHIPS, CLEAN WATER).
- **Prix :** ramassage ×1,15, DUO +2,50 $, TRIO +5 $, COMBO +7 $, Bol ×1,40 toujours non codés (le clone reprend les prix Clover).
- **Déploiement (blocage nº 10) :** domaine attribué par Matt ; restent la fusion PR #3, le déploiement Coolify/Contabo (ticket 16240531435) et la bascule DNS avec sauvegarde/retour arrière du WooCommerce (session PC ÉCRAN 10). Aucun achat, aucun envoi externe.

## 2026-12-10 — décisions de Matt (suite, mêmes règles que BMBD)

- **CRÉER dans Clover (11 articles) :** gâteaux entiers ×2 (58,95 $ / 60,00 $), brochettes ×2 (5,00 $ chacune), extras ×7 (1,00–4,00 $) — liste exacte avec prix dans `docs/CLOVER_ECART_2026-12-10.md`. Les extras ne doivent jamais manquer. Création par la session PC ÉCRAN 10 (tableau de bord Clover) ; ensuite rafraîchir le snapshot et régénérer le catalogue du clone.
- **Promos emporter ×3 :** téléphone seulement, affichées sur le site (mode ramassage), pas de commande en ligne (Repas familial 40,99 $, Super familial 59,99 $, Une pizza large 14" 16,99 $).
- **Bols Choix du Chef ×3 :** promotions/marketing, n'apparaissent PAS dans le menu en ligne (régulière 6,99 $, César 8,99 $, grecque 10,99 $). Déjà dans Clover, déjà absents du menu du clone : à garder ainsi.
- **LOGO : nouveau logo, librairie ChatGPT takatak.ca@gmail.com — jamais les vieilles photos de Canva.** Correction : la provenance du « Logo Pizza Inntime.png » trouvé en Drive n'est pas vérifiée — ne pas le poser sans confirmation qu'il s'agit de la version de la librairie.
- **Gâteau Oréo :** déjà 7,99 $ partout (comme les autres gâteaux) — pas de correction à 8,00 $ (c'était l'état BMBD).
- **Sous-marins ×8 :** déjà dans le menu du clone (prix 7 po). Variantes 14 po : question ouverte.
- **Orthographe du nom de Matt :** en attente de sa réponse.

## Prix en ligne — codés (2026-12-10, Taktak)
- Source de vérité = prix affiche de Clover (caisse). `clone-pppmtl/src/lib/mode-pricing.ts` : ramassage = affiche × 1,15 ; livraison = affiche × 1,20 ; Bol Choix du Chef × 1,40 (règle codée + testée ; les 3 bols ne sont pas au menu en ligne, décision de Matt).
- Options DUO +2,50 $ / TRIO +5 $ / COMBO +7 $ : montants fixes déjà portés par les groupes d'options Clover (non multipliés).
- Serveur : `priceCloverCart` (Clover) et `order-service` (catalogue) recalculent selon `orderType` (PICKUP/DELIVERY) ; jamais depuis le navigateur. Menu affiché = prix ramassage (mode par défaut).
- Correction d'une note antérieure : le prix du catalogue n'est PAS le prix Clover ; Clover = affiche, l'ancien catalogue = livraison (17 écarts d'origine PPP).
- Interface (2026-12-10, 2e commit) : menu, fiche article et panier suivent le mode choisi (ramassage ×1,15 / livraison ×1,20) ; le panier est re-tarifé au changement de mode et à la restauration ; arrondi par cents identique à celui du serveur (test sur tous les articles, 2 modes).
- Vérifié : tsc 0 erreur ; vitest 278 réussis / 14 ignorés (PG) ; lint 0 erreur.

## 2026-12-10 — panier livraison (Taktak)
- Corrigé : en mode livraison l'interface affiche le prix que le serveur facture. Un écart d'1 ¢ (arrondi flottant) trouvé par test et corrigé. Vérifié : tsc 0, vitest 281 réussis / 14 ignorés, lint 0 erreur, build node-server OK.
- État LIVE revérifié : inntime.ca = WordPress/WooCommerce (HTTP 200) ; non déployé ; PR #3 non fusionnée (aucune décision de Matt inventée).

## 2026-12-10 — promos emporter ×3 affichées (Taktak)
- `clone-pppmtl/src/data/takeout-promos.ts` + `components/order/takeout-promos.tsx`, affichés sur /menu et /order en mode ramassage seulement ; lien « Commander par téléphone » (450-999-4999). Aucun bouton, aucun panier, aucun id commandable : les 3 promos ne sont PAS des articles du menu, n'ont pas de créneau Clover, et un paiement qui en porte l'id est refusé (menu_changed) en ramassage comme en livraison.
- Prix = prix v3 ramassage affichés tels quels (16,99 $ / 40,99 $ / 59,99 $, taxes en sus) ; textes FR = descriptions v3, EN = traduction de ces descriptions.
- Tests : `src/data/__tests__/takeout-promos.test.tsx` (3 promos exactes, vide en livraison FR/EN, pas de bouton/panier, absent du menu et du dépôt, commande refusée x2 modes x3 promos).
- Vérifié : tsc 0, vitest 286 réussis / 14 ignorés, lint 0 erreur, build node-server OK ; /menu servi par le build contient les promos ; /order n'est pas rendu côté serveur (vérifié par test du composant seulement).
- Pas fait (décisions de Matt) : création des 11 articles Clover, logo, photos, offres/récompenses, courriel de marque, réseaux, Google, Uber Eats/Skip, alerte fraude, déploiement/DNS, fusion.
