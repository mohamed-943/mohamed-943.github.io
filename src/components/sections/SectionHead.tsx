import type { ReactNode } from 'react'
import { stagger } from '../../lib/reveal'

/** En-tête de section : numéro et libellé en petites capitales, grand titre, phrase d'introduction. */
export default function SectionHead({
  num,
  label,
  title,
  titleId,
  lead,
}: {
  num: string
  label: string
  title: ReactNode
  titleId: string
  lead?: ReactNode
}) {
  return (
    <div className="section-head">
      <p className="eyebrow" data-reveal>
        <span className="eyebrow-num">{num}</span> {label}
      </p>
      <h2 className="section-title" id={titleId} data-reveal style={stagger(1, 60)}>
        {title}
      </h2>
      {lead && (
        <p className="section-lead" data-reveal style={stagger(2, 60)}>
          {lead}
        </p>
      )}
    </div>
  )
}
