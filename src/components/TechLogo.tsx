// Logos des technologies (Simple Icons, licence CC0), affichés dans leurs couleurs de marque.
// Une technologie sans logo connu s'affiche en texte seul.
import type { CSSProperties } from 'react'
import type { SimpleIcon } from 'simple-icons'
import { techIcon } from '../lib/techIcons'

// Logo en couleur de marque. « dark » / « light » repère les teintes presque invisibles sur le fond
// d'un des thèmes (ex. Express ou Django sur fond nuit) : la CSS les remplace alors par la couleur du texte.
// Fonds de tokens.css : #070b16 (sombre) et #ffffff (clair).
const linear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
const BG_DARK = luminance('070b16')
const BG_LIGHT = 1

function tone(hex: string): 'dark' | 'light' | undefined {
  const l = luminance(hex)
  if (contrast(l, BG_DARK) < 2) return 'dark'
  if (contrast(l, BG_LIGHT) < 1.5) return 'light'
  return undefined
}

export function TechLogo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      className="tech-logo"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      data-tone={tone(icon.hex)}
      style={{ '--brand': `#${icon.hex}` } as CSSProperties}
    >
      <path d={icon.path} />
    </svg>
  )
}

/** Étiquette de technologie : logo + nom. */
export function TechTag({ name, className = '' }: { name: string; className?: string }) {
  const icon = techIcon(name)
  return (
    <li className={`tag tag-tech ${className}`}>
      {icon && <TechLogo icon={icon} />}
      {name}
    </li>
  )
}
