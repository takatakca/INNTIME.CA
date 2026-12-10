# État du projet inntime.ca — clone de pppmtl.com

Mis à jour : 2026-12-06 — signé Taktak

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
