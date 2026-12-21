import { useState } from 'react'
import { experiences } from '../../data/experience'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { techIcon } from '../../lib/techIcons'
import { stagger } from '../../lib/reveal'
import SectionHead from './SectionHead'
import { TechLogo, TechTag } from '../TechLogo'
import './journey.css'

/**
 * Parcours. Sur mobile, chaque carte se déplie comme les compétences : l'en-tête montre le poste,
 * l'entreprise et un aperçu des technologies ; le premier stage est ouvert.
 */
export default function Journey() {
  const t = useT()
  const lang = useLang()
  const isMobile = useMediaQuery('(max-width: 760px)')
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHead num="03" label={t(ui.journey.title)} titleId="journey-title" title={t(ui.journey.work)} lead={t(ui.journey.lead)} />

        <ol className={`jr-list${isMobile ? ' is-accordion' : ''}`}>
          {experiences.map((e, i) => {
            const isOpen = !isMobile || open.has(i)
            const company = (
              <>
                {e.company} <span aria-hidden="true">·</span> <span>{t(e.sector)}</span>
              </>
            )
            const details = (
              <>
                <ul className="jr-points">
                  {e.points.map((pt, k) => (
                    <li key={k}>{t(pt)}</li>
                  ))}
                </ul>
                <ul className="tag-list" aria-label={t(ui.journey.stack)}>
                  {e.stack.map((s) => (
                    <TechTag key={s} name={s} />
                  ))}
                </ul>
              </>
            )
            const logos = e.stack
              .map((s) => techIcon(s))
              .filter((x): x is NonNullable<typeof x> => x !== undefined)
              .slice(0, 5)

            return (
              <li className={`jr-item${isOpen ? ' is-open' : ''}`} key={e.company} data-reveal style={stagger(i, 110)}>
                <div className="jr-when">
                  <span className="jr-dot" aria-hidden="true" />
                  <p className="jr-period">{t(e.period)}</p>
                  <p className="jr-place">{t(e.place)}</p>
                </div>
                {isMobile ? (
                  <article className="jr-card card">
                    <h3 className="jr-head">
                      <button
                        type="button"
                        className="jr-toggle"
                        aria-expanded={isOpen}
                        aria-controls={`jr-panel-${i}`}
                        onClick={() => toggle(i)}
                      >
                        <span className="jr-role">{t(e.role)}</span>
                        <span className="jr-company">{company}</span>
                        <span className="jr-summary" aria-hidden="true">
                          <span className="jr-preview">
                            {logos.map((icon) => (
                              <TechLogo key={icon.slug} icon={icon} />
                            ))}
                          </span>
                          {ui.journey.details[lang](e.points.length)}
                        </span>
                        <span className="jr-chevron" aria-hidden="true" />
                      </button>
                    </h3>
                    <div className="jr-panel" id={`jr-panel-${i}`} inert={!isOpen}>
                      <div>{details}</div>
                    </div>
                  </article>
                ) : (
                  <article className="jr-card card">
                    <h3 className="jr-role">{t(e.role)}</h3>
                    <p className="jr-company">{company}</p>
                    {details}
                  </article>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
