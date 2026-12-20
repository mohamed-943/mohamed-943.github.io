import { useLang } from '../../i18n'
import { Frame } from './Frame'
import { C } from './theme'
import { useCoverTimeline, LEN } from './useCoverTimeline'

// Burndown chart sur 3 sprints d'une semaine : la courbe réelle suit la droite idéale.
const X0 = 90
const X1 = 590
const Y0 = 70
const Y1 = 320
const DAYS = 15
const xOf = (d: number) => X0 + (d / DAYS) * (X1 - X0)
const yOf = (v: number) => Y1 - v * (Y1 - Y0)
// Reste à faire (part du backlog) à la fin de chaque jour : paliers, puis rattrapage en fin de sprint.
const REAL = [1, 1, 0.94, 0.86, 0.8, 0.68, 0.68, 0.6, 0.52, 0.47, 0.36, 0.33, 0.25, 0.14, 0.06, 0]
const REAL_PATH = REAL.map((v, d) => `${d ? 'L' : 'M'}${xOf(d).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ')

const TXT = {
  fr: {
    title: 'burndown · 9 User Stories',
    ideal: 'idéal',
    sprint: (n: number) => `Sprint ${n}`,
    label: 'Animation : burndown chart sur trois sprints d’une semaine, le reste à faire descend jusqu’à zéro',
  },
  en: {
    title: 'burndown · 9 User Stories',
    ideal: 'ideal',
    sprint: (n: number) => `Sprint ${n}`,
    label: 'Animation: burndown chart over three one-week sprints, the remaining work goes down to zero',
  },
}

export default function ScrumCover({ active }: { active: boolean }) {
  const L = TXT[useLang()]
  const ref = useCoverTimeline(
    (tl, q) => {
      tl.fromTo(q('.sc-scene'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
        .fromTo(q('.sc-sprint'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.15 }, 0.2)
        .fromTo(q('.sc-ideal'), { strokeDashoffset: LEN }, { strokeDashoffset: 0, duration: 1, ease: 'power1.inOut' }, 0.4)
        .fromTo(q('.sc-real'), { strokeDashoffset: LEN }, { strokeDashoffset: 0, duration: 3.2, ease: 'none' }, 1)
        .fromTo(q('.sc-end'), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.5 }, 4.2)
        .to(q('.sc-scene'), { opacity: 0, duration: 0.5 }, 6)
    },
    active,
    0.7,
  )

  return (
    <Frame ref={ref} active={active} label={L.label}>
      <g className="sc-scene">
        <text x={X0} y="46" fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
          {L.title}
        </text>
        {[0, 1, 2].map((s) => (
          <g key={s} className="sc-sprint">
            <rect x={xOf(s * 5)} y={Y0} width={xOf(5) - X0 - 6} height={Y1 - Y0} rx="8" fill={C.signal} fillOpacity={0.04 + s * 0.02} />
            <text x={xOf(s * 5 + 2.5) - 3} y={Y1 + 24} textAnchor="middle" fill={C.mute} fontSize="12" fontFamily="var(--font-sans)">
              {L.sprint(s + 1)}
            </text>
          </g>
        ))}
        <line x1={X0} x2={X0} y1={Y0} y2={Y1} stroke={C.line} />
        <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke={C.line} />
        <path
          className="sc-ideal"
          d={`M${X0} ${Y0} L${X1} ${Y1}`}
          pathLength={1}
          fill="none"
          stroke={C.mute}
          strokeWidth="1.6"
          strokeDasharray="6 6"
        />
        <text x={X0 + 70} y={Y0 + 18} fill={C.mute} fontSize="11" fontFamily="var(--font-sans)">
          {L.ideal}
        </text>
        <path className="sc-real" d={REAL_PATH} pathLength={1} fill="none" stroke={C.signal} strokeWidth="2.6" strokeLinejoin="round" />
        <circle className="sc-end" cx={X1} cy={Y1} r="7" fill={C.signal} stroke={C.ink} strokeWidth="2" />
      </g>
    </Frame>
  )
}
