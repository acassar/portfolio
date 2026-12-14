# Portfolio — Adrien Cassar

Portfolio personnel : présentation, projets perso (Canapact, Lanceur, projets en préparation) et contact. Le CV complet est sur [adrien-cassar.fr/cv](https://adrien-cassar.fr/cv).

Stack : Vue 3 (Composition API, `<script setup>`), Vite, TypeScript.

## Lancer en local

```bash
npm install
npm run dev        # serveur de dev Vite
npm run build      # vérification de types (vue-tsc) puis build dans dist/
npm run preview    # sert le build
```

## Organisation

```
src/
├─ App.vue                   # mise en page, halos et effet scanlines selon le thème
├─ style.css                 # styles globaux et classes partagées (boutons, chips, surfaces)
├─ themes.ts                 # les 8 thèmes, chacun = un jeu de variables CSS
├─ composables/useTheme.ts   # thème courant, appliqué sur <html> et mémorisé dans localStorage
├─ data/projects.ts          # contenu : projets, projets en préparation, contacts, lien CV
└─ components/
   ├─ SiteHeader.vue         # barre du haut + sélecteur de thème
   ├─ ThemeMenu.vue          # menu des thèmes (Échap ou clic extérieur pour fermer)
   ├─ HeroSection.vue
   ├─ ProjectsSection.vue    # projets mis en avant + « D'autres en préparation »
   ├─ CanapactPreview.vue    # aperçu dessiné de l'écran Canapact
   ├─ LanceurPreview.vue     # aperçu dessiné de la fenêtre du Lanceur
   └─ ContactSection.vue
```

## Thèmes

Pastel (par défaut), Néon, Éditorial, Brutaliste, Terminal, Rétro 80, Suisse, Luxe. Le choix du visiteur est gardé dans `localStorage` (`portfolio-theme`).

Pour modifier un thème ou en ajouter un, il suffit d'éditer `src/themes.ts` : chaque clé de `vars` devient une variable CSS (`"h1-color"` → `--h1-color`) utilisée par les composants.

## Contenu

Tout le texte des projets et des contacts est dans `src/data/projects.ts`. Pour ajouter un projet en préparation, ajoutez une entrée à `UPCOMING_PROJECTS`.
