import { skills } from '../../data/skills'
import { useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { stagger } from '../../lib/reveal'
import SectionHead from './SectionHead'
import './skills.css'

export default function Skills() {
  const t = useT()
  return (
    <section className="section section-alt skills" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead num="04" label={t(ui.skills.title)} titleId="skills-title" title={t(ui.skills.title)} lead={t(ui.skills.lead)} />
        <ul className="sk-grid">
          {skills.map((g, i) => (
            <li key={i} data-reveal style={stagger(i)}>
              <article className="sk-card card">
                <h3 className="sk-name">
                  <span className="sk-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {t(g.name)}
                </h3>
                <ul className="tag-list">
                  {g.items.map((s, k) => (
                    <li className="tag" key={k}>
                      {t(s)}
                    </li>
                  ))}
                  {g.learning?.map((s, k) => (
                    <li className="tag tag-learning" key={`l${k}`}>
                      {t(s)}
                      <span className="sr-only"> {t(ui.skills.learning)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
