import { useLang } from '../../i18n'
import { Frame } from './Frame'
import { C } from './theme'
import { useCoverTimeline } from './useCoverTimeline'

// Déploiement blue/green : le répartiteur bascule le trafic de l'ancienne version vers la nouvelle.
const GREEN = '#5fd39a'
const LB = { x: 70, y: 168, w: 120, h: 64 }
const BLUE_Y = 92
const GREEN_Y = 248
const TASK_X = [300, 400, 500]
const TW = 78
const TH = 60

const TXT = {
  fr: {
    lb: 'répartiteur',
    blue: 'version actuelle',
    green: 'nouvelle version',
    switch: 'bascule sans coupure',
    label: 'Animation : déploiement blue/green, le trafic passe de la version actuelle à la nouvelle version sans coupure',
  },
  en: {
    lb: 'load balancer',
    blue: 'current version',
    green: 'new version',
    switch: 'zero-downtime switch',
    label: 'Animation: blue/green deployment, traffic moves from the current version to the new one with no downtime',
  },
}

function Task({ x, y, color, cls }: { x: number; y: number; color: string; cls: string }) {
  return (
    <g className={cls}>
      <rect x={x} y={y} width={TW} height={TH} rx="10" fill={C.panel} stroke={color} strokeWidth="1.6" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + 14} y={y + 14 + i * 12} width={i === 1 ? 34 : 50} height="5" rx="2.5" fill={color} opacity="0.7" />
      ))}
    </g>
  )
}

export default function CloudCover({ active }: { active: boolean }) {
  const L = TXT[useLang()]
  const ref = useCoverTimeline(
    (tl, q) => {
      tl.fromTo(q('.cl-scene'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
        .fromTo(q('.cl-blue'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, 0.2)
        .fromTo(q('.cl-to-blue'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.6)
        .fromTo(q('.cl-green'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, 1.4)
        .to(q('.cl-to-blue'), { opacity: 0.12, duration: 0.6 }, 2.6)
        .fromTo(q('.cl-to-green'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.6)
        .fromTo(q('.cl-badge'), { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 2.8)
        .to(q('.cl-blue'), { opacity: 0.25, duration: 0.6 }, 3.4)
        .to(q('.cl-scene'), { opacity: 0, duration: 0.5 }, 5.8)
    },
    active,
    0.75,
  )

  const link = (y: number) => `M${LB.x + LB.w} ${LB.y + LB.h / 2} C 250 ${LB.y + LB.h / 2}, 250 ${y + TH / 2}, ${TASK_X[0]} ${y + TH / 2}`

  return (
    <Frame ref={ref} active={active} label={L.label}>
      <g className="cl-scene">
        <rect x={LB.x} y={LB.y} width={LB.w} height={LB.h} rx="12" fill={C.panel} stroke={C.signal} strokeWidth="1.6" />
        <text
          x={LB.x + LB.w / 2}
          y={LB.y + 30}
          textAnchor="middle"
          fill={C.ink}
          fontSize="15"
          fontFamily="var(--font-sans)"
          fontWeight="600"
        >
          ALB
        </text>
        <text x={LB.x + LB.w / 2} y={LB.y + 48} textAnchor="middle" fill={C.mute} fontSize="11" fontFamily="var(--font-sans)">
          {L.lb}
        </text>
        <path className="cl-to-blue" d={link(BLUE_Y)} fill="none" stroke={C.signal} strokeWidth="2.4" />
        <path className="cl-to-green" d={link(GREEN_Y)} fill="none" stroke={GREEN} strokeWidth="2.4" />
        <text x={TASK_X[0]} y={BLUE_Y - 12} fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.blue}
        </text>
        <text x={TASK_X[0]} y={GREEN_Y + TH + 22} fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.green}
        </text>
        {TASK_X.map((x) => (
          <Task key={`b${x}`} x={x} y={BLUE_Y} color={C.signal} cls="cl-blue" />
        ))}
        {TASK_X.map((x) => (
          <Task key={`g${x}`} x={x} y={GREEN_Y} color={GREEN} cls="cl-green" />
        ))}
        <g className="cl-badge">
          <rect x="398" y="186" width="180" height="30" rx="15" fill="rgba(95,211,154,0.12)" stroke={GREEN} />
          <text x="488" y="206" textAnchor="middle" fill={C.ink} fontSize="12" fontFamily="var(--font-sans)" fontWeight="500">
            {L.switch}
          </text>
        </g>
      </g>
    </Frame>
  )
}
