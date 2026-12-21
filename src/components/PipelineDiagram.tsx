import { useRef } from 'react'
import type { Pipeline } from '../data/types'
import { useT } from '../i18n'
import { ui } from '../i18n/ui'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { stagger } from '../lib/reveal'
import { prepareStrokes, LEN } from './covers/useCoverTimeline'
import './pipeline.css'

// Schéma d'architecture généré à partir des données du projet.
// Les nœuds apparaissent colonne par colonne, puis des signaux circulent en continu sur les liaisons.
const BW = 136
const BH = 56
const CW = 178
const RH = 84
const PAD = 24
/** Caractères (police mono 11 px) qui tiennent dans un cadre de largeur BW */
const SUB_MAX = 17

export default function PipelineDiagram({ pipeline }: { pipeline: Pipeline }) {
  const ref = useRef<HTMLDivElement>(null)
  const t = useT()
  const maxCol = Math.max(...pipeline.nodes.map((n) => n.col))
  const maxRow = Math.max(...pipeline.nodes.map((n) => n.row))
  const W = PAD * 2 + maxCol * CW + BW
  const H = PAD * 2 + maxRow * RH + BH
  // Version mobile : une étape par colonne, nœuds de la colonne dans l'ordre des lignes.
  const cols = [...new Set(pipeline.nodes.map((n) => n.col))].sort((a, b) => a - b)
  const steps = cols.map((c) => pipeline.nodes.filter((n) => n.col === c).sort((a, b) => a.row - b.row))
  const pos = Object.fromEntries(pipeline.nodes.map((n) => [n.id, { x: PAD + n.col * CW, y: PAD + n.row * RH, n }]))

  const edgePath = (a: string, b: string) => {
    const s = pos[a]
    const t = pos[b]
    if (t.n.col > s.n.col) {
      const x1 = s.x + BW
      const y1 = s.y + BH / 2
      const x2 = t.x
      const y2 = t.y + BH / 2
      const mx = (x1 + x2) / 2
      return `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
    }
    if (t.n.col === s.n.col) {
      const down = t.n.row > s.n.row
      const x = s.x + BW / 2 + (down ? -12 : 12)
      return `M${x} ${down ? s.y + BH : s.y} L ${x} ${down ? t.y : t.y + BH}`
    }
    // liaison de retour : passe sous les nœuds
    const x1 = s.x + BW / 2
    const x2 = t.x + BW / 2
    const yb = Math.max(s.y, t.y) + BH + 26
    return `M${x1} ${s.y + BH} C ${x1} ${yb}, ${x2} ${yb}, ${x2} ${t.y + BH}`
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      // Sur mobile, le schéma est remplacé par la liste d'étapes (.pl-steps) : rien à animer.
      if (prefersReducedMotion() || !ref.current || ref.current.offsetParent === null) return
      prepareStrokes(ref.current)
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 78%' } })
      tl.from(q('.pl-node'), { opacity: 0, y: 14, duration: 0.7, stagger: (i) => Number(q('.pl-node')[i].getAttribute('data-col')) * 0.14 })
        .fromTo(q('.pl-edge'), { strokeDashoffset: LEN }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.05, ease: 'power2.inOut' }, 0.2)
        .add(() => {
          q('.pl-packet').forEach((el, i) => {
            const path = q('.pl-edge')[i] as unknown as SVGPathElement
            gsap.set(el, { opacity: 1 })
            gsap.to(el, {
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
              duration: 1.6,
              repeat: -1,
              repeatDelay: 1.4,
              delay: Number(el.getAttribute('data-col')) * 0.35,
              ease: 'power1.inOut',
            })
          })
        })
    },
    { scope: ref },
  )

  return (
    <figure className="pipeline">
      <div className="pipeline-scroll" ref={ref} tabIndex={0} aria-label={t(ui.pipeline.scroll)}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 900) }} role="img" aria-label={t(pipeline.caption)}>
          {pipeline.edges.map(([a, b], i) => (
            <path key={i} className="pl-edge" d={edgePath(a, b)} pathLength={1} />
          ))}
          {pipeline.edges.map(([a], i) => (
            <circle key={i} className="pl-packet" r="4" data-col={pos[a].n.col} opacity="0" />
          ))}
          {pipeline.nodes.map((n) => {
            const p = pos[n.id]
            return (
              <g key={n.id} className={`pl-node${n.accent ? ' is-accent' : ''}`} data-col={n.col} transform={`translate(${p.x} ${p.y})`}>
                <rect width={BW} height={BH} rx="10" />
                <text x="14" y={n.sub ? 23 : 33} className="pl-label">
                  {t(n.label)}
                </text>
                {n.sub && (
                  <text
                    x="14"
                    y="42"
                    className="pl-sub"
                    // Sous-titre trop long pour le cadre : resserré pour tenir dedans
                    {...(t(n.sub).length > SUB_MAX ? { textLength: BW - 24, lengthAdjust: 'spacingAndGlyphs' } : {})}
                  >
                    {t(n.sub)}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <ol className="pl-steps" aria-label={t(pipeline.caption)}>
        {steps.map((nodes, i) => (
          <li key={i} className="pl-step" data-reveal style={stagger(i, 90)}>
            <span className="pl-step-dot" aria-hidden="true" />
            <div className={`pl-step-nodes${nodes.length > 1 ? ' is-multi' : ''}`}>
              {nodes.map((n) => (
                <div key={n.id} className={`pl-chip${n.accent ? ' is-accent' : ''}`}>
                  <b>{t(n.label)}</b>
                  {n.sub && <small>{t(n.sub)}</small>}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <figcaption>{t(pipeline.caption)}</figcaption>
    </figure>
  )
}
