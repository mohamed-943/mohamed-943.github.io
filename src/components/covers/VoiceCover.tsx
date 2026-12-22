import { useLang } from '../../i18n'
import { Frame } from './Frame'
import { C } from './theme'
import { useCoverTimeline } from './useCoverTimeline'

// Une phrase est captée, transcrite, passe par le pipeline, et le robot répond à voix haute.
// La LED de la tête suit l'état : vert à l'écoute, bleu en réflexion, blanc quand il parle.
const GREEN = '#5ee0a0'
const bars = (n: number, seed: number) =>
  Array.from({ length: n }, (_, i) => 6 + Math.abs(Math.sin(i * 0.9 + seed) * 18 + Math.sin(i * 2.3 + seed * 2) * 9))
const IN = bars(26, 0.4)
const OUT = bars(26, 1.7)
const STAGES = ['VAD', 'Whisper', 'LLM', 'Piper']
const TXT = {
  fr: {
    states: ['écoute', 'réflexion', 'parole'],
    question: '« Sibo, tu parles anglais ? »',
    answer: '« Oui, et français aussi. »',
    label:
      'Animation : une phrase est captée, transcrite puis traitée par le pipeline vocal, et le robot répond à voix haute ; sa LED passe du vert au bleu puis au blanc',
  },
  en: {
    states: ['listening', 'thinking', 'speaking'],
    question: '“Sibo, do you speak French?”',
    answer: '“Yes, and English too.”',
    label:
      'Animation: a sentence is captured, transcribed and processed by the voice pipeline, then the robot answers aloud; its LED turns from green to blue to white',
  },
}
const LEDS = [GREEN, C.signal, C.ink]

export default function VoiceCover({ active }: { active: boolean }) {
  const L = TXT[useLang()]
  const ref = useCoverTimeline(
    (tl, q) => {
      const led = (k: number, at: number) => tl.to(q('.vc-led'), { opacity: (i) => (i === k ? 1 : 0), duration: 0.25 }, at)
      tl.fromTo(q('.vc-scene'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
      led(0, 0)
      tl.fromTo(q('.vc-in'), { scaleY: 0.1, transformOrigin: '50% 50%' }, { scaleY: 1, duration: 0.3, stagger: 0.04 }, 0.3).fromTo(
        q('.vc-q'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5 },
        1.5,
      )
      led(1, 1.8)
      tl.fromTo(q('.vc-stage'), { fill: C.panel }, { fill: 'rgba(122,162,255,0.28)', duration: 0.3, stagger: 0.35 }, 1.9).fromTo(
        q('.vc-stage-t'),
        { fill: C.mute },
        { fill: C.ink, duration: 0.3, stagger: 0.35 },
        1.9,
      )
      led(2, 3.4)
      tl.fromTo(q('.vc-a'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 3.4)
        .fromTo(q('.vc-out'), { scaleY: 0.1, transformOrigin: '50% 50%' }, { scaleY: 1, duration: 0.3, stagger: 0.04 }, 3.5)
        .to(q('.vc-scene'), { opacity: 0, duration: 0.5 }, 6.2)
    },
    active,
    0.72,
  )

  return (
    <Frame ref={ref} active={active} label={L.label}>
      <g className="vc-scene">
        {/* État de la LED de la tête */}
        <rect x="40" y="28" width="150" height="30" rx="15" fill={C.panel} stroke={C.line} />
        {LEDS.map((c, k) => (
          <g key={k} className="vc-led" opacity={k === 2 ? 1 : 0}>
            <circle cx="60" cy="43" r="9" fill={c} opacity="0.22" />
            <circle cx="60" cy="43" r="5" fill={c} />
            <text x="76" y="47.5" fill={C.ink} fontSize="12.5" fontFamily="var(--font-sans)">
              LED · {L.states[k]}
            </text>
          </g>
        ))}

        {/* Ce que dit l'utilisateur */}
        <text x="40" y="104" fill={C.mute} fontSize="11" fontFamily="var(--font-mono)">
          micro
        </text>
        {IN.map((h, i) => (
          <rect key={i} className="vc-in" x={40 + i * 9} y={140 - h / 2} width="4.5" height={h} rx="2.25" fill={GREEN} opacity="0.85" />
        ))}
        <g className="vc-q">
          <rect x="300" y="118" width="300" height="44" rx="12" fill={C.panel} stroke={C.line} />
          <text x="450" y="145" textAnchor="middle" fill={C.ink} fontSize="14" fontFamily="var(--font-sans)">
            {L.question}
          </text>
        </g>

        {/* Pipeline embarqué */}
        {STAGES.map((s, i) => (
          <g key={s}>
            {i > 0 && <line x1={40 + i * 142 - 22} x2={40 + i * 142} y1="215" y2="215" stroke={C.line} strokeWidth="1.5" />}
            <rect className="vc-stage" x={40 + i * 142} y="195" width="120" height="40" rx="10" fill={C.panel} stroke={C.line} />
            <text
              className="vc-stage-t"
              x={100 + i * 142}
              y="220"
              textAnchor="middle"
              fill={C.mute}
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {s}
            </text>
          </g>
        ))}

        {/* Réponse du robot */}
        <g className="vc-a">
          <rect x="40" y="268" width="300" height="44" rx="12" fill="rgba(122,162,255,0.16)" stroke={C.signal} strokeOpacity="0.5" />
          <text x="190" y="295" textAnchor="middle" fill={C.ink} fontSize="14" fontFamily="var(--font-sans)">
            {L.answer}
          </text>
        </g>
        <text x="600" y="258" textAnchor="end" fill={C.mute} fontSize="11" fontFamily="var(--font-mono)">
          PlayStream()
        </text>
        {OUT.map((h, i) => (
          <rect key={i} className="vc-out" x={370 + i * 9} y={290 - h / 2} width="4.5" height={h} rx="2.25" fill={C.ice} opacity="0.85" />
        ))}
        <text x="40" y="360" fill={C.mute} fontSize="11" fontFamily="var(--font-mono)">
          Unitree G1 · Jetson Orin
        </text>
      </g>
    </Frame>
  )
}
