import { useState } from 'react'
import { skills } from '../../data/skills'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { techIcon } from '../../lib/techIcons'
import { stagger } from '../../lib/reveal'
import SectionHead from './SectionHead'
import { TechLogo, TechTag } from '../TechLogo'
import './skills.css'

/**
 * Compétences par domaine.
 * Ordinateur : une carte par domaine. Mobile : accordéon dans un seul panneau ; chaque ligne montre
 * le nombre d'outils et un aperçu de leurs logos, le premier domaine est ouvert.
 */
export default function Skills() {
  const t = useT()
  const lang = useLang()
  const isMobile = useMediaQuery('(max-width: 640px)')
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section className="section section-alt skills" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead num="04" label={t(ui.skills.title)} titleId="skills-title" title={t(ui.skills.title)} lead={t(ui.skills.lead)} />
        <ul className={`sk-grid${isMobile ? ' is-accordion' : ''}`}>
          {skills.map((g, i) => {
            const num = (
              <span className="sk-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            )
            const tags = (
              <ul className="tag-list">
                {g.items.map((s, k) => (
                  <TechTag key={k} name={t(s)} />
                ))}
                {g.learning?.map((s, k) => (
                  <li className="tag tag-learning" key={`l${k}`}>
                    {t(s)}
                    <span className="sr-only"> {t(ui.skills.learning)}</span>
                  </li>
                ))}
              </ul>
            )

            if (!isMobile) {
              return (
                <li key={i} data-reveal style={stagger(i)}>
                  <article className="sk-card card">
                    <h3 className="sk-name">
                      {num}
                      {t(g.name)}
                    </h3>
                    {tags}
                  </article>
                </li>
              )
            }

            const isOpen = open.has(i)
            const count = g.items.length + (g.learning?.length ?? 0)
            const logos = g.items
              .map((s) => techIcon(t(s)))
              .filter((x): x is NonNullable<typeof x> => x !== undefined)
              .filter((x, k, all) => all.findIndex((y) => y.slug === x.slug) === k)
              .slice(0, 4)
            return (
              <li key={i} className={`sk-item${isOpen ? ' is-open' : ''}`}>
                <h3 className="sk-name">
                  <button
                    type="button"
                    className="sk-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`sk-panel-${i}`}
                    onClick={() => toggle(i)}
                  >
                    {num}
                    <span className="sk-label">
                      {t(g.name)}
                      <small>{ui.skills.tools[lang](count)}</small>
                    </span>
                    <span className="sk-preview" aria-hidden="true">
                      {logos.map((icon) => (
                        <TechLogo key={icon.slug} icon={icon} />
                      ))}
                    </span>
                    <span className="sk-chevron" aria-hidden="true" />
                  </button>
                </h3>
                <div className="sk-panel" id={`sk-panel-${i}`} inert={!isOpen}>
                  <div>{tags}</div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
