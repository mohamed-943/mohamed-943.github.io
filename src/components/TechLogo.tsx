// Logos des technologies (Simple Icons, licence CC0), affichés en monochrome et colorés au survol.
// Une technologie sans logo connu s'affiche en texte seul.
import type { CSSProperties } from 'react'
import type { SimpleIcon } from 'simple-icons'
import { techIcon } from '../lib/techIcons'

// Couleur de marque au survol, sauf si elle est trop sombre pour rester lisible sur fond sombre.
function brandStyle(icon: SimpleIcon): CSSProperties | undefined {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(icon.hex.slice(i, i + 2), 16) / 255)
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.22 ? ({ '--brand': `#${icon.hex}` } as CSSProperties) : undefined
}

export function TechLogo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg className="tech-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

/** Étiquette de technologie : logo + nom. */
export function TechTag({ name, className = '' }: { name: string; className?: string }) {
  const icon = techIcon(name)
  return (
    <li className={`tag tag-tech ${className}`} style={icon ? brandStyle(icon) : undefined}>
      {icon && <TechLogo icon={icon} />}
      {name}
    </li>
  )
}
