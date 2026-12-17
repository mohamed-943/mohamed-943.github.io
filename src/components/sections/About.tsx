import { certifications } from '../../data/certifications'
import { experiences } from '../../data/experience'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { stagger } from '../../lib/reveal'
import CountUp from '../CountUp'
import SectionHead from './SectionHead'
import './about.css'

export default function About() {
  const t = useT()
  const stats = [
    { n: experiences.length, label: ui.about.statInternships },
    { n: projects.length, label: ui.about.statProjects },
    { n: certifications.length, label: ui.about.statCerts },
  ]

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap ab-layout">
        <div>
          <SectionHead num="01" label={t(ui.about.title)} titleId="about-title" title={t(ui.about.heading)} lead={t(profile.intro)} />

          <dl className="ab-stats">
            {stats.map((s, i) => (
              <div className="ab-stat card" key={i} data-reveal style={stagger(i)}>
                <dt>{t(s.label)}</dt>
                <dd>
                  <CountUp to={s.n} />
                </dd>
              </div>
            ))}
            <div className="ab-stat card" data-reveal style={stagger(3)}>
              <dt>{t(ui.about.statLangs)}</dt>
              <dd>FR · EN</dd>
            </div>
          </dl>
        </div>

        <aside className="ab-side">
          <h3 className="ab-heading" data-reveal>
            {t(ui.about.education)}
          </h3>
          <ul className="ab-edu">
            {profile.education.map((ed, i) => (
              <li className="card" key={i} data-reveal style={stagger(i + 1)}>
                <p className="ab-period">{t(ed.period)}</p>
                <h4>{t(ed.title)}</h4>
                <p className="ab-school">{t(ed.school)}</p>
                <p className="ab-detail">{t(ed.detail)}</p>
              </li>
            ))}
          </ul>
          <h3 className="ab-heading" data-reveal>
            {t(ui.about.languages)}
          </h3>
          <ul className="ab-langs" data-reveal>
            {profile.languages.map((l, i) => (
              <li key={i}>
                <span>{t(l.name)}</span> {t(l.level)}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
