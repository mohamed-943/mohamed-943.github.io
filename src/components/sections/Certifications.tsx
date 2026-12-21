import { useMemo, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { certifications, inProgress } from '../../data/certifications'
import { profile } from '../../data/profile'
import type { CertDomain } from '../../data/types'
import { useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { stagger } from '../../lib/reveal'
import { ArrowIcon } from '../Icons'
import SectionHead from './SectionHead'
import './certifications.css'

type Filter = 'all' | CertDomain
/** Sur mobile, la liste est repliée au-delà de ce nombre de certificats. */
const MOBILE_LIMIT = 6
const FILTERS: Filter[] = ['all', 'ai-data', 'databases', 'cloud-network', 'programming', 'project-management']

export default function Certifications() {
  const lang = useLang()
  const t = useT()
  const [filter, setFilter] = useState<Filter>('all')

  const shown = useMemo(
    () =>
      certifications
        .filter((c) => filter === 'all' || c.domain === filter)
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year),
    [filter],
  )
  const isMobile = useMediaQuery('(max-width: 600px)')
  const [expanded, setExpanded] = useState(false)
  // Pas de bouton pour masquer un seul certificat
  const collapsible = isMobile && shown.length > MOBILE_LIMIT + 1
  const visible = collapsible && !expanded ? shown.slice(0, MOBILE_LIMIT) : shown
  const toggle = () => {
    if (expanded) document.getElementById('certifications')?.scrollIntoView({ block: 'start' })
    setExpanded(!expanded)
  }
  const count = (f: Filter) => (f === 'all' ? certifications.length : certifications.filter((c) => c.domain === f).length)

  return (
    <section className="section certs" id="certifications" aria-labelledby="certifications-title">
      <div className="wrap">
        <SectionHead
          num="05"
          label={t(ui.certs.title)}
          titleId="certifications-title"
          title={t(ui.certs.title)}
          lead={ui.certs.lead[lang](certifications.length)}
        />

        <div className="ct-ongoing" data-reveal>
          <p className="ct-ongoing-label">
            <span className="ct-pulse" aria-hidden="true" />
            {t(ui.certs.ongoing)}
          </p>
          <ul className="ct-ongoing-list">
            {inProgress.map((p) => (
              <li key={p.title} className="ct-track">
                <span className="ct-track-title">{p.title}</span>
                <span className="ct-track-count">{ui.certs.courses[lang](p.done, p.total)}</span>
                <span
                  className="ct-bar"
                  role="progressbar"
                  aria-label={p.title}
                  aria-valuemin={0}
                  aria-valuemax={p.total}
                  aria-valuenow={p.done}
                  aria-valuetext={ui.certs.courses[lang](p.done, p.total)}
                >
                  <span style={{ width: `${(p.done / p.total) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ct-filters" role="group" aria-label={t(ui.certs.filter)} data-reveal>
          {FILTERS.map((f) => (
            <button key={f} className="ct-filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {t(f === 'all' ? ui.certs.all : ui.certDomains[f])}
              <span className="ct-filter-n">{count(f)}</span>
            </button>
          ))}
        </div>

        {/* key : la grille est recréée à chaque filtre, les cartes réapparaissent en cascade */}
        <ul className="ct-grid" id="ct-list" key={filter} aria-live="polite">
          {visible.map((c, i) => (
            <li key={t(c.title)} data-reveal style={stagger(i, 45)}>
              <article className={`ct-card${c.featured ? ' is-featured' : ''}`}>
                <p className="ct-domain">{t(ui.certDomains[c.domain])}</p>
                <h3 className="ct-title">{t(c.title)}</h3>
                <p className="ct-meta">
                  <span>{c.issuer}</span>
                  {t(c.date) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t(c.date)}</span>
                    </>
                  )}
                </p>
                {c.featured && <span className="ct-star" role="img" title={t(ui.certs.featured)} aria-label={t(ui.certs.featured)} />}
                {c.url && (
                  <a className="link-arrow ct-verify" href={c.url} target="_blank" rel="noreferrer">
                    {t(ui.certs.verify)} <ArrowIcon />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ul>

        {collapsible && (
          <button type="button" className="ct-more" aria-expanded={expanded} aria-controls="ct-list" onClick={toggle}>
            {expanded ? t(ui.certs.showLess) : ui.certs.showMore[lang](shown.length - MOBILE_LIMIT)}
            <ArrowIcon />
          </button>
        )}

        <p className="ct-profile" data-reveal>
          <a className="link-arrow" href={profile.credly} target="_blank" rel="noreferrer">
            {t(ui.certs.credly)} <ArrowIcon />
          </a>
        </p>
      </div>
    </section>
  )
}
