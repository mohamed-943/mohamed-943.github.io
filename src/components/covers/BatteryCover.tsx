import { useLang } from '../../i18n'
import { Frame } from './Frame'
import { C } from './theme'
import { useCoverTimeline, LEN } from './useCoverTimeline'

// Température d'une batterie pendant une charge : l'alerte précoce tombe bien avant le seuil de 45 °C.
const X0 = 92
const X1 = 600
const Y_LOW = 330
const Y_HIGH = 70
const T_MIN = 24
const T_MAX = 52
const yOf = (t: number) => Y_LOW - ((t - T_MIN) / (T_MAX - T_MIN)) * (Y_LOW - Y_HIGH)
const Y45 = yOf(45)
const temp = (k: number) => 27 + 22 * k ** 1.7 + Math.sin(k * 21) * 0.5
const CURVE = Array.from({ length: 64 }, (_, i) => {
  const k = i / 63
  return `${i ? 'L' : 'M'}${(X0 + k * (X1 - X0)).toFixed(1)} ${yOf(temp(k)).toFixed(1)}`
}).join(' ')
const ALERT_K = 0.42
const AX = X0 + ALERT_K * (X1 - X0)
const AY = yOf(temp(ALERT_K))
const CROSS_K = (() => {
  for (let i = 0; i <= 200; i++) if (temp(i / 200) >= 45) return i / 200
  return 1
})()
const CX = X0 + CROSS_K * (X1 - X0)

const TXT = {
  fr: {
    title: 'température pendant la charge',
    limit: 'seuil 45 °C',
    alert: 'alerte précoce',
    lead: '32 min d’avance',
    label: 'Animation : la température d’une batterie monte pendant la charge, une alerte précoce est donnée bien avant le seuil de 45 °C',
  },
  en: {
    title: 'temperature while charging',
    limit: '45 °C threshold',
    alert: 'early alert',
    lead: '32 min ahead',
    label: 'Animation: a battery’s temperature rises while charging, an early alert is raised well before the 45 °C threshold',
  },
}

export default function BatteryCover({ active }: { active: boolean }) {
  const L = TXT[useLang()]
  const ref = useCoverTimeline(
    (tl, q) => {
      tl.fromTo(q('.bt-scene'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
        .fromTo(q('.bt-limit'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.2)
        .fromTo(q('.bt-curve'), { strokeDashoffset: LEN }, { strokeDashoffset: 0, duration: 3.6, ease: 'none' }, 0.4)
        .fromTo(
          q('.bt-ring'),
          { scale: 0.4, opacity: 1, transformOrigin: '50% 50%' },
          { scale: 2.6, opacity: 0, duration: 1.2, ease: 'power2.out', immediateRender: false },
          0.4 + 3.6 * ALERT_K,
        )
        .fromTo(q('.bt-dot'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.4 + 3.6 * ALERT_K)
        .fromTo(q('.bt-badge'), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.5 + 3.6 * ALERT_K)
        .fromTo(q('.bt-span'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.4 + 3.6 * CROSS_K)
        .to(q('.bt-scene'), { opacity: 0, duration: 0.5 }, 6.4)
    },
    active,
    0.8,
  )

  return (
    <Frame ref={ref} active={active} label={L.label}>
      <g className="bt-scene">
        <text x={X0} y="44" fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.title}
        </text>
        {/* Pile stylisée */}
        <g transform="translate(30 150)">
          <rect x="0" y="8" width="34" height="96" rx="6" fill="none" stroke={C.line} strokeWidth="2" />
          <rect x="10" y="0" width="14" height="8" rx="2" fill={C.line} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="6" y={82 - i * 22} width="22" height="16" rx="3" fill={C.signal} fillOpacity={0.25 + i * 0.15} />
          ))}
        </g>
        <line x1={X0} x2={X1} y1={Y_LOW} y2={Y_LOW} stroke={C.line} />
        <g className="bt-limit">
          <line x1={X0} x2={X1} y1={Y45} y2={Y45} stroke={C.alert} strokeDasharray="5 6" strokeWidth="1.4" />
          <text x={X1} y={Y45 - 8} textAnchor="end" fill={C.alert} fontSize="12" fontFamily="var(--font-sans)">
            {L.limit}
          </text>
        </g>
        <path className="bt-curve" d={CURVE} pathLength={1} fill="none" stroke={C.signal} strokeWidth="2.4" strokeLinejoin="round" />
        <circle className="bt-ring" opacity="0" cx={AX} cy={AY} r="12" fill="none" stroke={C.alert} strokeWidth="2" />
        <circle className="bt-dot" cx={AX} cy={AY} r="5" fill={C.alert} />
        <g className="bt-span">
          <line x1={AX} x2={CX} y1={Y_LOW + 22} y2={Y_LOW + 22} stroke={C.signal2} strokeWidth="1.4" />
          <line x1={AX} x2={AX} y1={Y_LOW + 16} y2={Y_LOW + 28} stroke={C.signal2} />
          <line x1={CX} x2={CX} y1={Y_LOW + 16} y2={Y_LOW + 28} stroke={C.signal2} />
          <text x={(AX + CX) / 2} y={Y_LOW + 44} textAnchor="middle" fill={C.ink} fontSize="12" fontFamily="var(--font-sans)">
            {L.lead}
          </text>
        </g>
        <g className="bt-badge">
          <rect x={AX - 70} y={AY - 62} width="140" height="34" rx="17" fill="rgba(255,154,82,0.14)" stroke={C.alert} />
          <circle cx={AX - 50} cy={AY - 45} r="5" fill={C.alert} />
          <text x={AX - 38} y={AY - 40} fill={C.ink} fontSize="13" fontFamily="var(--font-sans)" fontWeight="500">
            {L.alert}
          </text>
        </g>
      </g>
    </Frame>
  )
}
