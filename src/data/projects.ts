export const CV_URL = 'https://adrien-cassar.fr/cv'

export interface Contact {
  label: string
  value: string
  href: string
  external?: boolean
}

export const CONTACTS: Contact[] = [
  { label: 'E-mail', value: 'pro@adrien-cassar.fr', href: 'mailto:pro@adrien-cassar.fr' },
  { label: 'Téléphone', value: '06 47 88 49 26', href: 'tel:+33647884926' },
  {
    label: 'GitHub',
    value: 'github.com/acassar',
    href: 'https://github.com/acassar',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'in/adrien-cassar',
    href: 'https://www.linkedin.com/in/adrien-cassar',
    external: true,
  },
]

export interface FeaturedProject {
  id: 'canapact' | 'lanceur'
  name: string
  status: string
  tags: string[]
  tagline?: string
  description: string
  features: string[]
  stack?: string
  link: { label: string; href: string; caption?: string; primary: boolean }
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'canapact',
    name: 'Canapact',
    status: 'En ligne',
    tags: ['Web · mobile'],
    tagline: "« Promis, je t'attends. »",
    description:
      "La watchlist de ceux qui regardent à deux, ou à plus. Pour chaque vidéo, chacun dit s'il laisse les autres la regarder sans lui. Fini le « tu l'as regardé sans moi ?! ».",
    features: [
      'Groupes à rejoindre ou créer',
      'Ajout de vidéos YouTube par lien',
      'Mode invité, sans compte',
      'Interface en français et en anglais',
      'Sans pub ni revente de données',
      'Projet solo, développé avec Claude Code',
    ],
    link: {
      label: "Ouvrir l'app",
      href: 'https://canapact.fr',
      caption: 'canapact.fr',
      primary: true,
    },
  },
  {
    id: 'lanceur',
    name: 'Lanceur',
    status: 'Terminé · v0.2.1',
    tags: ['Windows'],
    description:
      "Un lanceur d'apps pour Windows : une icône dans la barre des tâches et une fenêtre de lancement rapide pour les jeux Steam, les applications installées et les apps web.",
    features: [
      'Raccourci global Win + Alt + Espace',
      'Recherche par nom ou initiales',
      'Import des jeux Steam installés',
      'Détection des applis du menu Démarrer',
      'Favoris, récents, glisser-déposer',
      'Installeur Windows et CI GitHub Actions',
    ],
    stack: 'Tauri 2 · Rust · Vue 3 · TypeScript',
    link: { label: 'Voir sur GitHub', href: 'https://github.com/acassar/lanceur', primary: false },
  },
]

export interface UpcomingProject {
  kind: string
  status: string
  /** true : point « actif », false : point d'accent */
  active: boolean
  name: string
  description: string
  stack: string
}

export const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    kind: 'Jeu',
    status: 'En développement',
    active: true,
    name: 'Angle mort',
    description:
      'Un jeu de déduction en temps réel pour 2 à 8 joueurs. Chacun voit le code secret des autres, jamais le sien, et doit le décoder avant eux.',
    stack: 'PWA TypeScript · Vite · React · Colyseus · Fly.io',
  },
  {
    kind: 'Création',
    status: 'Alpha',
    active: true,
    name: 'Histoires interactives',
    description:
      'Un studio pour écrire des récits à choix sous forme de graphe de nœuds, et un lecteur mobile pour les vivre.',
    stack: 'React · TypeScript · React Flow',
  },
  {
    kind: 'Jeu',
    status: 'En développement',
    active: true,
    name: 'NKG Ages',
    description:
      'Jeu de grande stratégie mondial dans le navigateur : fronts dynamiques, diplomatie, économie et simulation en temps réel.',
    stack: 'Vue 3 · Pinia · MapLibre · deck.gl · Web Worker',
  },
]
