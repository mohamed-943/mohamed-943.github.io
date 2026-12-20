import { useMemo, useState } from 'react'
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
  const ongoing = inProgress.map((p) => `${p.title} (${t(p.progress)})`).join(t(ui.certs.and))

  return (
    <section className="section certs" id="certifications" aria-labelledby="certifications-title">
      <div className="wrap">
        <SectionHead
          num="05"
          label={t(ui.certs.title)}
          titleId="certifications-title"
          title={t(ui.certs.title)}
          lead={ui.certs.lead[lang](certifications.length, ongoing)}
        />

        <div className="ct-filters" role="group" aria-label={t(ui.certs.filter)} data-reveal>
          {FILTERS.map((f) => (
            <button key={f} className="ct-filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {t(f === 'all' ? ui.certs.all : ui.certDomains[f])}
            </button>
          ))}
        </div>

        {/* key : la grille est recréée à chaque filtre, les cartes réapparaissent en cascade */}
        <ul className="ct-grid" key={filter} aria-live="polite">
          {shown.map((c, i) => (
            <li key={t(c.title)} data-reveal style={stagger(i, 45)}>
              <article className={`ct-card card${c.featured ? ' is-featured' : ''}`}>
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

        <p className="ct-profile" data-reveal>
          <a className="link-arrow" href={profile.credly} target="_blank" rel="noreferrer">
            {t(ui.certs.credly)} <ArrowIcon />
          </a>
        </p>
      </div>
    </section>
  )
}
