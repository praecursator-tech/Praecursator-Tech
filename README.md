# Vokabeltrainer — Test de vocabulaire allemand → français

Application web statique (aucun build, aucune dépendance) : quiz de vocabulaire par QCM, suivi d'apprentissage par « bâtons » (✓), sauvegarde locale + synchronisation en ligne (Gist).

**Jouer : [praecursator-tech.github.io/Praecursator-Tech](https://praecursator-tech.github.io/Praecursator-Tech/)**

---

## Fichiers

| Fichier | Rôle |
|---|---|
| `data-a1.js`, `data-a2.js`, `data-b1.js` | Bases A1 (678), A2 (606), B1 (1747) |
| `data.js` | Base « travail » (216, vocab en cours d'apprentissage) + mode « Toutes les bases » |
| `themen.js` | Taxonomie thématique : `THEMEN` (de → id) + `THEMEN_LABELS` |
| `beispiele.js` | Exemples en contexte (travail : 304, A1 : 678, A2 : 606, B1 : 1747 ; clés = ids de base) |
| `app.js`, `index.html`, `style.css` | Logique, interface, style |

## Règles du jeu

- 10 mots par test (ou longueur au choix, ou illimité), 4 à 10 réponses par question (au choix, 4 par défaut), sens DE→FR ou FR→DE.
- Distracteurs de même famille grammaticale, faux amis privilégiés.
- Bâtons : 0–1 ✓ = `neu` · 2–3 ✓ = `wiederholen` · 4 ✓ = `en cours` · 5+ ✓ = `gelernt` · filtre par statut possible.
- Bâtons stockés par base d'origine ; fusion locale/nuage = maximum des deux compteurs.
- Bouton « 🤷 Ignorer » : révèle la réponse quand on ne connaît pas le mot ; pas de ✓, le mot part dans « à revoir » et les ignorées sont comptées à part dans le résultat.
- Marques en bas de la page quiz : 3 cases (⭐ favori / ❓ interrogation / ✅ acquis — cochable sur tout mot, sans changer les bâtons ; procédure acquis : cocher puis répondre correctement) ; listes consultables depuis le menu (« Mes listes »), sauvegardées en local (`vokabel_marks_v1`).
- Exemple en contexte (« Beispiel », allemand uniquement) et bouton « Question suivante » affichés juste sous le mot, au-dessus des réponses — lisibles immédiatement même avec 10 réponses.
- Isolement des acquis : le filtre « gelernt » exclut les mots ✅ acquis (option « ✅ acquis » pour les revoir) ; la case « Exclure aussi les acquis » les retire en plus des tirages « tous » / illimité.
- Filtre « Préfixe/suffixe » : familles morphologiques calculées au chargement (`-ung`, `-heit`, `-ieren`, préfixes verbaux `ver-`, `ab-`, `an-`…), visibles dès 2 mots dans le pool.

## Taxonomie Thema (11 thèmes + 1)

Attribution mot par mot dans `themen.js`, contrôlée par tests (couverture, doublons, validité).

| Id | Thème | Mots |
|---|---|---|
| `perso` | Menschen, Familie & Gefühle | 354 |
| `sante` | Körper & Gesundheit | 186 |
| `essen` | Essen & Trinken | 176 |
| `wohnen` | Wohnen & Haushalt | 175 |
| `arbeit` | Arbeit, Schule & Studium | 309 |
| `unterwegs` | Unterwegs: Verkehr & Reisen | 184 |
| `einkauf` | Einkaufen & Geld | 118 |
| `natur` | Natur, Wetter & Umwelt | 277 |
| `zeit` | Zeit & Zahlen | 299 |
| `komm` | Kommunikation & Medien | 274 |
| `kultur` | Kultur, Freizeit & Kunst | 151 |
| `funk` | Funktionswörter & Allgemein | 744 |

Notes d'implémentation : l'id `schule` fusionne dans `arbeit` (catégorie unique) ; mots inclassables → `funk` ; la table de correspondance est inversée (`THEMA_OF`) car 3 mots (`essen`, `wohnen`, `unterwegs`) portent le même nom qu'un id de catégorie. Taxonomie maison inspirée des listes Goethe A1–B1 — rien d'officiel n'existe à ce niveau de granularité (14 catégories proposées, 12 retenues, validées ensemble le 2026-12-02).

## Prochaine fonctionnalité à rajouter

> Hygiène : User deposit here new ideas / asks once if it should be worked on and if refused go back to work in progress

1. Travailler les distracteurs pour qu'il soit plus efficace
2. Retravailler la base de Beispiel avec des exemples plus compliqués littéraire

## Prochaine fonctionnalité à rajouter

> Hygiène : User deposit here spotted errors and interrogation / read once each new session

## Questions ouvertes (méthodologie)

> Hygiène : chaque question a un statut. Une question résolue est supprimée (décision consignée dans le commit/PR), pas cochée. Objectif : liste courte, relue à chaque session de travail.

1. **23 % de `funk`** : trop de mots génériques (verbes courants, adjectifs de base) sans thème. Faut-il réaffecter au cas par cas, créer une catégorie « Verbes & adjectifs courants », ou laisser tel quel ? *(ouvert — relecture utilisateur en attente)*
2. **Arbitrages tranchés sans validation** : `die Bank` → Einkaufen, `das Bild` → Kommunikation & Medien, `wandern`/`Wanderung` → Unterwegs. À réviser si contestés. *(ouvert)*
3. **Vérification linguistique** : B1 vérifiée ; A2 partiellement (PONS) ; articles et familles grammaticales à recontrôler sur A1/A2 après les rajouts de fichiers. *(en cours)*
4. **Double-sens** (`die Bank` banc/banque…) : premier sens retenu, gestion multi-sens reportée. *(reporté, assumé)*

## Pièges & leçons (journal d'erreurs curaté)

> Hygiène : uniquement les erreurs **coûteuses ou récurrentes** (pas les typos). Max ~10 entrées ; une leçon appliquée et démontrée peut être retirée. Chaque entrée : symptôme → cause → règle.

- **Fusion d'une PR avant le dernier push** (PR #7) : un commit livré après la fusion a été perdu, récupéré en cherry-pick. → Règle : avant de fusionner, vérifier que le nombre de commits affiché correspond à ce qui a été convenu.
- **Listes de mots jointes par un séparateur** : la virgule casse (`der, die, das`), l'assignation par clé directe casse aussi (collision mot/id de catégorie). → Règle : séparateur `|` + lookup inversé + test de couverture systématique.
- **`const` au niveau script (Node `vm`/`Function`)** : invisibles hors du scope du script → erreurs « is not defined » trompeuses. → Règle : dans les harnais, passer par `return { ... }` de `new Function`.
- **Signature de commit GPG rejetée (403)** dans le clone → `git -c commit.gpgsign=false commit`.
- **Jamais de token dans les échanges ou les fichiers** (un token a fuité dans une conversation, révoqué depuis). → Règle : token uniquement dans le champ prévu de l'interface, jamais dans le repo.

## Historique de révision

| Date (UTC) | PR | Contenu |
|---|---|---|
| 2026-12-03 | #20 | Bouton « Ignorer » replacé tout en bas de la page quiz (sous « Arrêter le test ») |
| 2026-12-03 | #19 | Exemple + bouton « suivant » sous le mot (au-dessus des réponses) ; case ✅ acquis étendue à tous les mots ; exemple en allemand uniquement (#16 intégré et fermé) |
| 2026-12-03 | #18 | Bouton « Ignorer » + mots ✅ acquis (case au statut gelernt, isolement du filtre gelernt, 3ᵉ liste) + fix affichage (carte centrée qui rognait les 10 réponses) + cache-busting |
| 2026-12-03 | #17 | Paliers à 4 niveaux (neu/wiederholen/en cours/gelernt) + favoris & interrogations (2 cases, listes consultables) |
| 2026-12-03 | #15 | Nombre de réponses réglable par question (4 à 10, 4 par défaut) |
| 2026-12-03 | #14 | Filtre « Préfixe/suffixe » : `cat` recalculé en familles morphologiques, anciennes catégories retirées |
| 2026-12-03 | #13 | Formes féminines corrigées : die Friseurin, die Schülerin, die Sekretärin (données + exemples + thema) |
| 2026-12-03 | #12 | Beispiele B1 (1747), vérification linguistique B1 : couverture complète des 4 bases |
| 2026-12-03 | #11 | Beispiele A2 (606), vérification linguistique A2 |
| 2026-12-03 | #10 | Beispiele A1 (678), vérification linguistique A1, base morte « essentiels » retirée de data.js |
| 2026-12-03 | #9 | README réécrit : taxonomie thema documentée, questions ouvertes, pièges & leçons |
| 2026-12-03 | #8 | Taxonomie thema + filtre, dédoublonnage travail (216), options « toutes bases »/« illimité » en tête |
| 2026-12-03 | #7 | Articles manquants, filtre catégorie conditionnel, exemples + affinage grammatical |
| 2026-12-02 | #6 | Test illimité + option toutes les bases, bâtons par base d'origine |
| 2026-12-02 | #5 | Beispiele en contexte, greifend/packend, corrections A1 |
