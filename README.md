# 🦉 LettresPrépa Major — *Les arcanes de la création* (CPGE 2026-2027)

> **Plateforme interactive style Duolingo Rouge Carmin** d'une densité exceptionnelle pour **majorer en Français-Philosophie CPGE** (MPSI/MP, PCSI/PC, PSI, PT, MP2I, BCPST) sur le thème officiel 2026-2027 **« Les arcanes de la création »** (BO n° 21 du 21 mai 2026).

🌐 **Accès en ligne (GitHub Pages — installable en PWA)** : [https://prudhonnathan-dev.github.io/lettresprepa-major/](https://prudhonnathan-dev.github.io/lettresprepa-major/)

---

## 🎯 Contenu & Densité de la Plateforme

| Module | Densité | Contenu détaillé |
| :--- | :--- | :--- |
| 🗺️ **Parcours Duolingo Rouge** | **24 Unités · 144 Leçons · 24 Coffres · 576 Questions** | Parcours progressif en 7 sections (Thème & *Ion*, *République X*, *L'Œuvre*, *Un lieu à soi*, Méthodo Dissertation & Résumé, Confrontations X-ENS, Analyse Express / Culture / Style & Syntaxe) avec **7 types d'exercices interactifs** (QCM, Paires, Texte à trous, Chasse au contresens, Mise en ordre, Décompte CPGE, Micro-rédaction évaluée). |
| 🔍 **Analyse Express Chronométrée** | **12 Extraits · 96 Éléments Pertinents/Pièges expliqués** | Entraînement rapide (**Blitz 3 min**, **Khôlle 5 min** ou Libre) : segments annotés cliquables, tri **Pertinent ✓ vs Non pertinent ✗** (paraphrase, contresens, anachronisme, confusion de locuteur, hors-sujet), arbitrage de problématique, mini-synthèse auto-évaluée et **correction chirurgicale élément par élément (/20)** + plan et rédaction Major. |
| 📖 **Cours & Résumés Intégraux** | **12 Chapitres + 4 Œuvres (30 chapitres/étapes)** | Cours encyclopédique complet **ET** onglet dédié aux **résumés intégraux chapitre par chapitre** : Platon (*Ion* 6 étapes & *La République X* 595a–608b 6 étapes), Émile Zola (*L'Œuvre* — **les 12 chapitres**), Virginia Woolf (*Un lieu à soi* — **les 6 chapitres**) + galeries de personnages & 18 questions de quiz éclair. |
| 📚 **Culture Générale & Oral** | **18 Études de Livres · 16 Q Quiz · 18 Sujets Khôlle** | 18 chefs-d'œuvre étudiés (Balzac, Aristote, Baudelaire, Flaubert, Proust, Kant, Nietzsche, Valéry, Wilde, Mary Shelley, Bourdieu, Beauvoir, Barthes, Benjamin, Ovide, Rilke, Hugo, Zweig) avec thèses, citations, ponts au programme et accroches prêtes en copie + **Simulateur de Khôlle** (chrono 20/10/3 min + grille jury /20). |
| ✂️ **Atelier Résumé CPGE** | **10 Sujets + Compteur Officiel Libre** | 5 CCINP (100 mots ±10 %) + 5 Centrale-Supélec (200 mots ±10 %), décompte officiel CPGE mot à mot (élisions, traits d'union, `-t-` euphonique, exceptions `aujourd'hui`/`qu'aujourd'hui`), détecteur de formules interdites (« l'auteur dit que ») et de recopie servile. |
| 🏆 **Banque Concours** | **36 Dissertations + 3 Épreuves Blanches (/20)** | X-ENS (8), Mines-Ponts (8), Centrale-Supélec (8), CCINP (8), e3a (2), PT (2) — chacune avec mots-clés, piège du jury, problématique Major, plan dialectique croisé 3×3 et introduction complète rédigée. |
| ⚡ **Fiches & Boîte à Outils** | **60 Flashcards 3D · 24 Figures · 20 Règles Langue** | 60 Flashcards 3D, **24 Figures de style avec effets analytiques à commenter**, 8 familles de connecteurs d'élite, 12 upgrades de style, **Top 20 fautes d'orthographe & syntaxe CPGE + Quiz 16 Q**, Lexique de 30 notions et Top 15 Pièges du Jury. |
| 📥 **Télécharger l'Application** | **PWA + Fichier Hors-Ligne (.HTML) + Backup JSON** | Icône de téléchargement dédiée (Desktop & Mobile) : installation native PWA (Android/iOS/PC), téléchargement en 1 clic d'une version 100 % autonome hors-connexion, et export/import de progression `.json`. |

---

## 📚 Programme Officiel 2026-2027 couvert

1. **Platon**, *Ion* (trad. Monique Canto, 530a–542b) & *La République*, livre X (**595a–608b strictement**, trad. Georges Leroux)
2. **Émile Zola**, *L'Œuvre* (1886, 12 chapitres)
3. **Virginia Woolf**, *Un lieu à soi* (1929, trad. Marie Darrieussecq, 6 chapitres)

---

## 🛠️ Développement, Tests & Build autonome

```bash
# Lancer la suite complète de tests (20 modules JS, 576 Q parcours, 12 analyses, 10 résumés, 36 disserts, 18 livres, PWA)
npm test

# Recompiler le bundle HTML 100 % autonome dans dist/lettresprepa_major.html
npm run build
```
