import { experiences } from '../../data/experience'
import { useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { stagger } from '../../lib/reveal'
import SectionHead from './SectionHead'
import './journey.css'

export default function Journey() {
  const t = useT()
  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHead num="03" label={t(ui.journey.title)} titleId="journey-title" title={t(ui.journey.work)} lead={t(ui.journey.lead)} />

        <ol className="jr-list">
          {experiences.map((e, i) => (
            <li className="jr-item" key={e.company} data-reveal style={stagger(i, 110)}>
              <div className="jr-when">
                <span className="jr-dot" aria-hidden="true" />
                <p className="jr-period">{t(e.period)}</p>
                <p className="jr-place">{t(e.place)}</p>
              </div>
              <article className="jr-card card">
                <h3 className="jr-role">{t(e.role)}</h3>
                <p className="jr-company">
                  {e.company} <span aria-hidden="true">·</span> <span>{t(e.sector)}</span>
                </p>
                <ul className="jr-points">
                  {e.points.map((pt, k) => (
                    <li key={k}>{t(pt)}</li>
                  ))}
                </ul>
                <ul className="tag-list" aria-label={t(ui.journey.stack)}>
                  {e.stack.map((s) => (
                    <li className="tag" key={s}>
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
