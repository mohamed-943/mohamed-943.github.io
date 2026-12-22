import { lazy, Suspense, type ComponentType } from 'react'
import type { CoverKind } from '../../data/types'
import './covers.css'

// Chaque couverture est chargée à la demande, dans son propre fichier : le JS principal reste léger.
// En attendant, le cadre sombre de .cover s'affiche seul.
const MAP: Record<CoverKind, ComponentType<{ active: boolean }>> = {
  reputation: lazy(() => import('./ReputationCover')),
  clinical: lazy(() => import('./ClinicalCover')),
  sentinel: lazy(() => import('./SentinelCover')),
  rag: lazy(() => import('./RagCover')),
  energy: lazy(() => import('./EnergyCover')),
  trading: lazy(() => import('./TradingCover')),
  battery: lazy(() => import('./BatteryCover')),
  cloud: lazy(() => import('./CloudCover')),
  devsecops: lazy(() => import('./DevSecOpsCover')),
  scrum: lazy(() => import('./ScrumCover')),
  voice: lazy(() => import('./VoiceCover')),
}

/** Couverture animée (motion design SVG + GSAP) d'un projet. */
export default function ProjectCover({ kind, active = true, className = '' }: { kind: CoverKind; active?: boolean; className?: string }) {
  const Cover = MAP[kind]
  return (
    <div className={`cover ${className}`}>
      <Suspense fallback={null}>
        <Cover active={active} />
      </Suspense>
    </div>
  )
}
