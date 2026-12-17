# Portfolio — Mohamed Traoré

Site personnel d’AI Engineer / Data Engineer, en **français et en anglais** (`/fr/`, `/en/`), en **mode clair et sombre** : études de cas de projets avec schémas d’architecture animés, parcours, compétences, certifications et contact.

**Stack** : React 19, TypeScript, Vite, GSAP (couvertures et schémas animés). Déployé par GitHub Actions sur GitHub Pages ; image Docker Nginx non-root.

## Démarrer

```bash
npm ci
npm run dev        # http://localhost:5173
```

| Commande                | Rôle                                                   |
| ----------------------- | ------------------------------------------------------ |
| `npm run dev`           | serveur de développement                               |
| `npm run check`         | formatage, lint, types et tests (comme la CI)          |
| `npm run build`         | build de production dans `dist/`                       |
| `make up` / `make down` | site de production dans Docker (http://localhost:8080) |
| `make help`             | toutes les commandes                                   |

Mettre une modification en ligne (branche, PR, déploiement) : voir [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Organisation

```
src/
  data/            le contenu du site, en { fr, en } (à modifier ici)  → docs/CONTENU.md
  i18n/            langues : routes /fr/ et /en/, textes de l'interface (ui.ts)
  components/
    covers/        6 couvertures en motion design (SVG + GSAP), une par projet
    sections/      hero, à propos, projets, parcours, compétences, certifications, contact
    PipelineDiagram.tsx   schémas d'architecture générés depuis les données
  lib/             thème clair/sombre, apparitions au défilement
  pages/           accueil, étude de cas, 404
  styles/tokens.css  couleurs des deux thèmes, typographie
docker/           serveur de production Nginx (SPA, cache) et en-têtes de sécurité partagés
.github/workflows  CI, déploiement, release, surveillance  → docs/DEVOPS.md
```

## Design et animations

- **Deux thèmes** : clair et sombre, choisis d’après le système puis mémorisés (bouton soleil / lune). Le thème est posé avant l’affichage par `public/theme-init.js`, sans flash.
- **Deux langues** : chaque page existe en `/fr/…` et `/en/…` ; le bouton FR / EN ouvre la même page dans l’autre langue. Le build écrit un `index.html` par adresse pour que GitHub Pages les serve en 200.
- **Palette** : bleu profond pour l’accent ; l’orange est réservé au sens « alerte ou décision humaine ».
- **Animations sobres** : apparitions douces au défilement, bandeau d’outils, compteurs, survols.
- **Couvertures de projets** : six scènes animées qui racontent ce que fait chaque système (collecte → score de risque, pause pour validation médicale, détection d’un pic de gaz, récupération top-5, interpolation d’une coupure, décisions de trading). Au repos elles montrent une image fixe ; elles jouent au survol de la carte (dès qu’elles sont visibles sur écran tactile et dans l’étude de cas).
- **Schémas d’architecture** : générés depuis `projects.ts`, ils se construisent colonne par colonne puis des paquets de données circulent sur les liaisons.
- Avec « Réduire les animations » activé dans le système, tout s’affiche en image fixe.

## Licence

Code sous licence MIT. Textes, photo et CV : © Mohamed Traoré, tous droits réservés.
