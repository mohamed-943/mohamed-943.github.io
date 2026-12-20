import { useLang } from '../../i18n'
import { Frame } from './Frame'
import { C } from './theme'
import { useCoverTimeline } from './useCoverTimeline'

// Une livraison franchit les contrôles un à un ; en dessous, les vulnérabilités des images fondent.
const GATES = ['SAST', 'SCA', 'Trivy', 'DAST', 'Gate']
const X0 = 96
const STEP = 112
const Y = 150
const R = 26

const TXT = {
  fr: {
    title: 'pipeline Jenkins · 5 Security Gates',
    vulns: 'vulnérabilités des images',
    before: 'avant',
    after: 'après',
    label:
      'Animation : une livraison franchit cinq contrôles de sécurité, et les vulnérabilités des images Docker diminuent de 66 % et 84 %',
  },
  en: {
    title: 'Jenkins pipeline · 5 Security Gates',
    vulns: 'image vulnerabilities',
    before: 'before',
    after: 'after',
    label: 'Animation: a release passes five security checks, and Docker image vulnerabilities drop by 66% and 84%',
  },
}

const BARS = [
  { y: 268, cut: 0.66, name: 'backend' },
  { y: 318, cut: 0.84, name: 'frontend' },
]
const BX = 180
const BW = 380

export default function DevSecOpsCover({ active }: { active: boolean }) {
  const L = TXT[useLang()]
  const ref = useCoverTimeline(
    (tl, q) => {
      tl.fromTo(q('.ds-scene'), { opacity: 0 }, { opacity: 1, duration: 0.4 }).fromTo(
        q('.ds-token'),
        { x: 0, opacity: 1 },
        { x: STEP * (GATES.length - 1), duration: 3.2, ease: 'none' },
        0.4,
      )
      GATES.forEach((_, i) => {
        tl.fromTo(
          q(`.ds-ok${i}`),
          { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' },
          { opacity: 1, scale: 1, duration: 0.35 },
          0.4 + (3.2 * i) / (GATES.length - 1),
        )
      })
      tl.fromTo(
        q('.ds-bar'),
        { attr: { width: BW } },
        {
          attr: { width: (_: number, el: Element) => Number((el as SVGElement).dataset.to) },
          duration: 1.4,
          ease: 'power2.inOut',
          stagger: 0.2,
        },
        1.4,
      )
        .fromTo(q('.ds-pct'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.2 }, 2.6)
        .to(q('.ds-token'), { opacity: 0, duration: 0.3 }, 3.7)
        .to(q('.ds-scene'), { opacity: 0, duration: 0.5 }, 5.8)
    },
    active,
    0.8,
  )

  return (
    <Frame ref={ref} active={active} label={L.label}>
      <g className="ds-scene">
        <text x={X0 - R} y="62" fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.title}
        </text>
        <line x1={X0} x2={X0 + STEP * (GATES.length - 1)} y1={Y} y2={Y} stroke={C.line} strokeWidth="2" />
        {GATES.map((g, i) => {
          const x = X0 + i * STEP
          const last = i === GATES.length - 1
          return (
            <g key={g}>
              <circle cx={x} cy={Y} r={R} fill={C.panel} stroke={last ? C.alert : C.line} strokeWidth="1.6" />
              <g className={`ds-ok${i}`}>
                <circle cx={x} cy={Y} r={R} fill="none" stroke={last ? C.alert : C.signal} strokeWidth="2" />
                <path
                  d={`M${x - 8} ${Y} l6 6 l11 -12`}
                  fill="none"
                  stroke={last ? C.alert : C.signal}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <text x={x} y={Y + R + 20} textAnchor="middle" fill={C.ink} fontSize="12" fontFamily="var(--font-sans)">
                {g}
              </text>
            </g>
          )
        })}
        <circle className="ds-token" cx={X0} cy={Y - R - 14} r="6" fill={C.signal2} />
        <text x={X0 - R} y="246" fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.vulns}
        </text>
        {BARS.map((b) => (
          <g key={b.name}>
            <text x={X0 - R} y={b.y + 14} fill={C.mute} fontSize="11" fontFamily="var(--font-mono)">
              {b.name}
            </text>
            <rect x={BX} y={b.y} width={BW} height="18" rx="5" fill="none" stroke={C.line} strokeDasharray="3 4" />
            <rect
              className="ds-bar"
              x={BX}
              y={b.y}
              width={BW}
              height="18"
              rx="5"
              fill={C.alert}
              fillOpacity="0.75"
              data-to={BW * (1 - b.cut)}
            />
            <text
              className="ds-pct"
              x={BX + BW * (1 - b.cut) + 10}
              y={b.y + 14}
              fill={C.ink}
              fontSize="12"
              fontFamily="var(--font-sans)"
              fontWeight="600"
            >
              −{Math.round(b.cut * 100)} %
            </text>
          </g>
        ))}
      </g>
    </Frame>
  )
}
