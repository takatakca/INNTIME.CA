# Pizza Inntime — recorded decisions

- 2026-12-06: Continue **`takatakca/INNTIME.CA`** from merged PR #2, not `cake-concierge`; both are separate projects. The target `inntime.ca` is contested and must be explicitly assigned by Matt before deployment.
- 2026-12-06: GitHub Actions **not blocked** at exact merge SHA `c133fbaf`: run 47653899823 succeeded. No runner fix warranted by evidence.
- 2026-12-06: Strengthen only local source validation (HTTP serving, bad paths, committed build) without calling any production provider or making a checkout. Node static server is for local preview; its successful tests are not proof of live publication.
- 2026-12-06: Follow Matt's **per-item YES** rule for purchases, outside sends, production deployment and domain changes. Preserve the existing WooCommerce site until the backup/rollback and commercial migration decision are approved.
- 2026-12-06: Canonical business conflicts remain unresolved; keep the values from the current approved brief while awaiting owner confirmation, as recorded in `docs/ETAT.md`. Do not invent new hours, postcodes or mail.


## 2026-12-06 — comparaison concurrentielle avec la vérité commerciale

Concurrent choisi : Pizza Pizza Canada, site officiel https://www.pizzapizza.ca/?ao=1, propose modes livraison/ramassage, menu local selon adresse, favoris et répétition de commande sur compte, coupons, fidélité et suivi. Voir docs/COMPETITIVE_AUDIT_2026-12-06.md.

Ajouter uniquement ce qui fonctionne avec des sources approuvées : comparateur des prix de catalogue, favoris locaux sans compte, impression, parcours anglais. Ne pas inventer de réduction, disponibilité, suivi, allergènes ni traduction de la description des plats.

Maintenir la règle : aucun achat ni opération externe LIVE sans oui spécifique de Matt; ne pas remplacer le WooCommerce réel avant sa décision d'attribuer le domaine.


- 2026-12-09: Le clone pppmtl rebrandé (directive Matt) est ajouté sous `clone-pppmtl/` pour ne pas détruire le site statique de `main` ni la PR #4. Quelle ligne devient canonique = décision de Matt ; aucune fusion de PR ni déploiement sans son oui.


## 2026-12-10 — décisions de Matt (réponses à l'avis « TERMINÉ — Inntime » du 2026-12-10 01:07)

- **Mise en ligne : OUI.** `inntime.ca` est confirmé comme domaine de Pizza Inntime. Avancer la mise en ligne sans redemander (décision déjà donnée le 2026-12-09, confirmée le 2026-12-10).
- **Ligne canonique : le clone de pppmtl.com, à grandeur.** Le site, le GitHub, l'information — tout est pareil partout, on ne diverge pas : même menu complet (mêmes articles, mêmes prix), même caisse Clover, mêmes adresses. Les noms de marques sont des noms de marketing enregistrés ; les opérations sont identiques d'une marque à l'autre. La PR #3 (tête `49214f7`, `mergeable_state: clean`, CI verte) est la ligne canonique ; le site statique de `main` reste à titre d'archive, non déployé.
- **Fusion PR #3 — geste restant :** l'API GitHub refuse la fusion d'une PR brouillon (405 « Pull Request is still a draft ») et le connecteur n'expose pas le passage « ready for review ». Étapes : passer la PR #3 « ready for review » dans l'interface GitHub, puis fusionner. À faire par la session PC (ÉCRAN 10, info@ — INNTIME dans sa liste du 2026-12-10 01:07). Ne pas contourner par une fusion locale.
- **Opérateur : Matthieu Wallace Barnard (Matt).** Matt : « l'opérateur, tu mets mon nom, le président de Quad holding, c'est moi ». Règle permanente (2026-11-09) : nom de Matt = Matthieu Wallace Barnard ; nom du REQ / président / directeur = Pierre Lévesque. La divergence REQ est préservée : on suit la déclaration de Matt pour les fiches qu'il ordonne, sans réécrire le fait REQ. À appliquer aux champs opérateur/légal du clone (pas encore fait — aucun champ opérateur repéré dans `main`).
- **Logo et photos : aller les chercher, ne pas redemander.** Les logos sont dans la librairie ChatGPT du compte takatak.ca@gmail.com, extraits dans Canva et Google Drive, chaque marque dans son dossier. Retrouvé le 2026-12-10 dans Drive : dossier « Pizza Inntime », fichier « Logo Pizza Inntime.png » (77 Ko, modifié 2026-12-08 00:56). La mention « aucun fichier de logo Inntime trouvé dans le Drive » de `docs/CLONE_ETAT.md` (2026-12-06) est donc périmée. Le logo-texte généré du clone reste temporaire jusqu'à la pose du logo officiel. Règle approuvée 2026-12-07 : logos des 18 franchises approuvés sans retour.
- **Le reste de l'information (heures, codes postaux, textes) est dans GitHub et Google Drive — la relire là plutôt que la demander.** Heures NDG appliquées : 11 h–23 h (directive de Matt). Code postal Hochelaga appliqué : H1W 3E4 (brief / issue #1) ; H1W 2E6 (COMPANY-INFORMATION.md) reste une divergence de source, à trancher par les sources, pas une nouvelle question à Matt.
- **Commande : Clover, un seul système de caisse, même menu partout.** Les liens de commande passent par Clover.
- **Déploiement : aucune inscription, aucun rabais d'inscription.** Tout se fait avec ce qui était déjà sur PPPMTL.com. Aucun achat, aucun envoi externe. Déploiement Coolify/Contabo (ticket 16240531435) et sort du domaine (WooCommerce de gâteaux toujours en place, dépôt `cake-concierge` revendiquant le même domaine) : à exécuter par la session PC (ÉCRAN 10) — sauvegarde/retour arrière du WooCommerce à prévoir avant bascule.
- **Prix du clone :** ramassage ×1,15, DUO +2,50 $ (breuvage seulement), TRIO +5 $, COMBO +7 $ (plats principaux seulement) et Bol Choix du Chef ×1,40 ne sont PAS codés ; le clone reprend les prix Clover. À implémenter ou à régler dans Clover (décision d'implémentation de la session PC, pas une question à Matt).
- **Alerte fraude « appel en cours » :** snippet non fourni, rien inventé ; à câbler quand le snippet est fourni.
- **Textes secondaires du clone (FAQ, aide, légal, /offers, /rewards) :** relecture humaine texte par texte reste à faire ; /offers et /rewards reprennent la mécanique PPP en attendant les vraies offres Inntime.
- **Articles Clover manquants — comparaison vérifiée le 2026-12-10** (snapshot Clover 2026-10-29 dans `clone-pppmtl/src/data/clover/inventory.snapshot.json` vs catalogue v3, 198 fiches, `data/menu.json`) : voir `docs/CLOVER_ECART_2026-12-10.md`. Résumé : 30 fiches v3 absentes du registre Clover (dont 16 variantes de taille des 8 sous-marins présents sans taille ; hors variantes : 14). Menu du clone : 167 articles ; 53 fiches v3 absentes du clone (dont 25 hors variantes de nom/taille). Le menu du clone n'est donc PAS complet aujourd'hui — à compléter par la session PC. Matt doit dire lesquels des articles listés sont les bons (il s'attendait à un menu déjà finalisé).
