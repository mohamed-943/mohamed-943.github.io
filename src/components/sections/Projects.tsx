import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'
import type { Project } from '../../data/types'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { paths, useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { prefersReducedMotion } from '../../lib/motion'
import { stagger } from '../../lib/reveal'
import ProjectCover from '../covers/ProjectCover'
import { ArrowIcon, ArrowLeftIcon } from '../Icons'
import { TechTag } from '../TechLogo'
import SectionHead from './SectionHead'
import './projects.css'

/**
 * Carte de projet. La couverture animée joue au survol (ou au focus clavier) ;
 * sur écran tactile, elle joue dès qu'elle est visible.
 */
function ProjectCard({ p, featured, index }: { p: Project; featured?: boolean; index: number }) {
  const lang = useLang()
  const t = useT()
  const canHover = useMediaQuery('(hover: hover)')
  const [hover, setHover] = useState(false)
  const href = paths.project(lang, p.slug)

  return (
    <li data-reveal style={stagger(index)}>
      <article
        className={`pj-card card${featured ? ' is-featured' : ''}`}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
      >
        <div className="pj-media">
          <ProjectCover kind={p.cover} active={!canHover || hover} />
        </div>
        <div className="pj-body">
          <p className="pj-meta">
            {featured && <span className="pj-badge">{t(ui.projects.featured)}</span>}
            <span>{t(p.period)}</span>
            <span aria-hidden="true">·</span>
            <span>{p.domains.map((d) => t(ui.domains[d])).join(', ')}</span>
          </p>
          <h3 className="pj-title">
            {/* Lien étendu à toute la carte (voir .pj-title a::after) */}
            <Link to={href}>{t(p.title)}</Link>
          </h3>
          <p className="pj-summary">{t(p.summary)}</p>
          {featured && (
            <dl className="pj-metrics">
              {p.metrics.slice(0, 3).map((m, i) => (
                <div key={i}>
                  <dd>{t(m.value)}</dd>
                  <dt>{t(m.label)}</dt>
                </div>
              ))}
            </dl>
          )}
          <ul className="tag-list pj-stack" aria-label={t(ui.caseStudy.stack)}>
            {p.stack.slice(0, featured ? 6 : 4).map((s) => (
              <TechTag key={s} name={s} />
            ))}
          </ul>
          <span className="link-arrow pj-more" aria-hidden="true">
            {t(ui.projects.read)} <ArrowIcon />
          </span>
        </div>
      </article>
    </li>
  )
}

/**
 * Carrousel horizontal (mobile) : suit la carte affichée pendant le glissement
 * et permet d'avancer ou de reculer avec les boutons.
 */
function useRail(count: number) {
  const ref = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const step = () => {
    const items = ref.current?.children
    if (!items || items.length < 2) return 1
    return (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft || 1
  }
  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setIndex(atEnd ? count - 1 : Math.round(el.scrollLeft / step()))
  }
  const go = (i: number) => {
    const target = Math.max(0, Math.min(count - 1, i))
    ref.current?.scrollTo({ left: target * step(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  return { ref, index, onScroll, go }
}

export default function Projects() {
  const t = useT()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  const isRail = useMediaQuery('(max-width: 720px)')
  const { ref: railRef, index: railIndex, onScroll: onRailScroll, go } = useRail(others.length)

  return (
    <section className="section section-alt projects" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          num="02"
          label={t(ui.projects.title)}
          titleId="projects-title"
          title={t(ui.projects.title)}
          lead={t(ui.projects.lead)}
        />

        <ul className="pj-featured">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} p={p} featured index={i} />
          ))}
        </ul>

        <div className="pj-subrow" data-reveal>
          <h3 className="pj-subhead" id="projects-more">
            {t(ui.projects.more)}
          </h3>
          {isRail && (
            <div className="pj-rail-nav">
              <span className="pj-rail-count" aria-live="polite">
                <b>{railIndex + 1}</b> / {others.length}
              </span>
              <button
                type="button"
                className="pj-rail-btn"
                onClick={() => go(railIndex - 1)}
                disabled={railIndex === 0}
                aria-label={t(ui.projects.prev)}
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                className="pj-rail-btn"
                onClick={() => go(railIndex + 1)}
                disabled={railIndex === others.length - 1}
                aria-label={t(ui.projects.next)}
              >
                <ArrowIcon />
              </button>
            </div>
          )}
        </div>
        <ul className="pj-grid" ref={railRef} onScroll={isRail ? onRailScroll : undefined} aria-labelledby="projects-more">
          {others.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </ul>
        {isRail && (
          <div className="pj-rail-progress" aria-hidden="true">
            {others.map((p, i) => (
              <span key={p.slug} className={i === railIndex ? 'is-on' : undefined} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
