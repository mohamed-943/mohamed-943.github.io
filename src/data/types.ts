// Types partagés par toutes les données du portfolio.
// Modifier le contenu se fait dans les fichiers de src/data/, jamais dans les composants.
// Tout texte affiché est un `Txt` : soit { fr, en }, soit une chaîne identique dans les deux langues.
import type { Txt } from '../i18n'

export type { Txt }

export type CoverKind =
  'reputation' | 'clinical' | 'sentinel' | 'rag' | 'energy' | 'trading' | 'battery' | 'cloud' | 'devsecops' | 'scrum' | 'voice'

export type Domain = 'ai' | 'data' | 'security' | 'web' | 'cloud' | 'pm'

export interface PipelineNode {
  id: string
  label: Txt
  /** Détail technique affiché sous le libellé (outil, modèle…) */
  sub?: Txt
  /** Colonne (0 = gauche) et ligne (0 = haut) dans la grille du schéma */
  col: number
  row: number
  /** Nœud qui porte une alerte ou une décision humaine : affiché en orange */
  accent?: boolean
}

export interface Pipeline {
  nodes: PipelineNode[]
  /** Arêtes orientées [source, cible] */
  edges: [string, string][]
  caption: Txt
}

export interface Metric {
  value: Txt
  label: Txt
}

export interface Project {
  slug: string
  title: Txt
  /** Une phrase : ce que fait le système, pour qui */
  summary: Txt
  period: Txt
  context: Txt
  domains: Domain[]
  cover: CoverKind
  /** Mis en avant en grand format dans la section Projets */
  featured?: boolean
  problem: Txt
  approach: Txt[]
  pipeline: Pipeline
  stack: string[]
  metrics: Metric[]
  /** Vide : l'étape « Ce que j'en retiens » n'est pas affichée */
  lessons: Txt[]
  /** Absent : projet sans code à montrer (ex. gestion de projet), aucun bouton de code */
  repo?: string
  /** false tant que le dépôt GitHub n'est pas public : le bouton est désactivé */
  repoPublished: boolean
  demo?: string
  /** Badge ou attestation vérifiable (Credly…) */
  credential?: { label: Txt; url: string }
  /** Mention affichée quand le code ne peut pas être publié */
  confidentiality?: Txt
  /** Chemins sous /public (ex. /projects/sentinel/dashboard.webp). Vide = couverture animée seule. */
  screenshots: { src: string; alt: Txt }[]
}

export interface Experience {
  role: Txt
  company: string
  sector: Txt
  place: Txt
  period: Txt
  points: Txt[]
  stack: string[]
}

export interface SkillGroup {
  name: Txt
  items: Txt[]
  learning?: Txt[]
}

export type CertDomain = 'ai-data' | 'databases' | 'cloud-network' | 'programming' | 'project-management'

export interface Certification {
  title: Txt
  issuer: string
  date: Txt
  /** Année pour le tri, 0 si inconnue */
  year: number
  domain: CertDomain
  featured?: boolean
  url?: string
}
