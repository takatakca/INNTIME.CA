# Pizza Inntime — release boundaries and verification

**Current verified state:** static built site stored under `site/`; no verified Pizza Inntime publication on `inntime.ca`. Public hostname presents the existing cake-delivery WooCommerce site. Another TAKATAK repository, `cake-concierge`, also targets this same hostname.

The repository CI tests source generation and local HTTP behavior; it does **not** deploy. [GitHub Actions 47661274693](https://github.com/takatakca/INNTIME.CA/actions/runs/47661274693) passed on source SHA `5c745623`. Documentation follow-up may yield another SHA.

Before any real deployment: obtain a **separate item-specific YES** from Matt identifying the domain owner and approved target. Verify Coolify/Contabo health (historical support ticket 16240531435), current WooCommerce host, backup checksum/restore and tested rollback, canonical opening hours/postal code/email, merchant pricing and desired external ordering URLs. Do not overwrite the existing live storefront without this explicit release plan.

When authorization arrives, rerun `npm test` (build, 198/19 catalog rules, canonical checks, 11 localhost HTTP requests) and compare the committed `site/` output. Deploy only to the approved host and verify the **actual hostname** returns Pizza Inntime homepage/menu/addresses/legal/sitemap/assets and correct 404 behavior. Record the final SHA/host and owner approval in `docs/AGENT_HANDOFF.md`. Do not claim success from GitHub alone.

No domain changes, external purchases, provider orders or customer messages were executed during this work.


## 2026-12-06 — fichiers anglais et contrôles de publication

npm test génère maintenant les pages françaises et site/en/ depuis les mêmes données, vérifie 198/19 et 16 réponses HTTP localhost. git diff --exit-code -- site vérifie que le site commité correspond au build. Actions 47666086605 et 47666299019 ont réussi sur les commits d'implémentation.

Une publication autorisée doit inclure site/en/, site/assets/menu.js, site/assets/style.css et sitemap.xml ; le serveur doit servir /en/ via /en/index.html. FR et EN utilisent la même source de prix et des préférences favorites locales uniquement.

Une CI verte n'est pas une preuve LIVE. inntime.ca continue de servir WooCommerce; l'autre dépôt cake-concierge revendique aussi le domaine. Sans accord de Matt, preuve de sauvegarde/restauration, hôte réel et vérification des liens de commande, NE PAS modifier DNS, encaisser, commander, déployer ou envoyer de messages.


## 2026-12-09 20:19 EST — Matt a confirmé le domaine; nouveaux contrôles de mise en ligne

Matt, 2026-12-09 17:37: « (d) Pizza Inntime : avancer la mise en ligne, domaine confirmé par Matt, sans rien payer. »

Le domaine cible de Pizza Inntime est maintenant confirmé par Matt; l'ancien préalable « obtenir le choix du domaine » est clos pour ce projet. Les autres barrières restent obligatoires : accès vérifié à l'hébergement, identification de l'origine qui sert actuellement WooCommerce, sauvegarde checksum et restauration réellement testée, rollback documenté, validation des données commerciales, puis tests sur une cible de préproduction approuvée. Le dépôt privé `takatakca/cake-concierge` revendique aussi le domaine et son runbook indique que son déploiement Cloudflare est manuel et désactivé par défaut. Aucune modification de ce dépôt ou de la boutique existante n'est autorisée dans cette reprise.

PR #4 HEAD `732103383ac5a978b1b3d3ffbdfe24d9ee95e567`; CI PR #48447151744 et push #48447144219 SUCCESS (npm test + vérification des artefacts `site/`). Cela vérifie le build commité, pas l'hôte public. La lecture directe du domaine a échoué dans l'accès Web et l'index public encore disponible affiche la boutique de gâteaux. Aucun accès Coolify/Contabo/SSH/DNS n'est exposé par les outils présents; aucune voie de déploiement de production n'est configurée dans les fichiers de workflow de cette PR.

Aucun paiement, aucun achat, aucune modification DNS, aucun merge ni déploiement n'a été fait. Ne pas déclarer LIVE et ne pas envoyer le courriel TERMINÉ avant vérification réelle du domaine.


## 2026-12-10 01:36 EST — contrôle LIVE et limites de publication

PR #4 reste OPEN/DRAFT/UNMERGED (HEAD `f09f4685f0b14f17dedf26c9775289a0fceb2b76`, 68 fichiers, 229 commits). CI push build run 48488804554 SUCCESS (npm test + parité artefacts site); run d'intégration 48488804459 toujours IN_PROGRESS au dernier contrôle. Aucun run PR ni statut combiné n'a fourni un feu vert additionnel.

Le 10 décembre, l'ouverture directe de https://inntime.ca/ est inaccessible à l'outil Web; le seul résultat indexé disponible, daté du mois dernier, affiche encore WooCommerce de gâteaux. Il ne prouve pas l'état HTTP courant, mais aucune preuve de Pizza Inntime LIVE n'existe. Google Drive est DISABLED_BY_ADMIN / NOT_AVAILABLE.

Aucune opération d'hébergement, DNS, merge, paiement ou déploiement. Aucun accès Coolify/Contabo/SSH; backup checksum, restauration et rollback non vérifiés; dépôt cake-concierge partage toujours la revendication de hostname. Protection stricte de la boutique WooCommerce. Ne pas basculer avant sauvegarde restaurable vérifiée, rollback éprouvé, cible isolée approuvée et accès réel. Aucun email TERMINÉ.


## 2026-12-10 01:42 EST — nouveau résultat d'intégration

Le build du HEAD précédent est vert (48488804554); l'intégration PostgreSQL/SMTP a échoué au scénario de récupération mailbox car le workflow test ne créait pas le second opérateur référencé. Un second opérateur distinct est maintenant créé dans le workflow de test (commit f048949d4d7e213cd5d0f3a491d96772b1ebb946); CI de ce commit non encore disponible. Aucune preuve LIVE, aucun accès hébergement ou sauvegarde/restauration/rollback. Le domaine public n'a pas pu être ouvert directement; l'index ancien montre la boutique de gâteaux. Ne pas déployer ni toucher à l'existant.


## 2026-12-10 01:45 EST — retest CI en cours

Le workflow d'intégration contenait deux déclarations `const secondOperatorToken` à la suite d'une mise à jour concurrente; l'une a été supprimée, en conservant le second opérateur distinct nécessaire au test de récupération. Nouveau HEAD de code `a78f8d8e1a9aed561905714997e25b45afd3ec29`; runs build 48489000447 et intégration 48489000505 en cours. Le run précédent échouait sur SyntaxError duplicate declaration. Aucune preuve LIVE, accès hébergement ou sauvegarde/restauration/rollback. Aucune action production.
