import { useCallback, useEffect, useRef, useState } from 'react'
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

/** Pas entre deux cartes et nombre de cartes entièrement visibles dans le cadre. */
function measureRail(el: HTMLElement | null) {
  const items = el?.children
  if (!el || !items || items.length < 2) return { step: 1, shown: 1 }
  const step = (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft || 1
  // Le cadre contient n cartes et n - 1 écarts : on ajoute un écart pour compter juste
  const gap = step - (items[0] as HTMLElement).offsetWidth
  return { step, shown: Math.max(1, Math.floor((el.clientWidth + gap + 4) / step)) }
}

/**
 * Carrousel horizontal des autres projets (mobile : une carte, ordinateur : trois).
 * Suit la position pendant le glissement et avance d'une carte avec les boutons.
 */
function useRail(count: number) {
  const ref = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(1)
  const sync = useCallback(() => {
    const el = ref.current
    if (!el) return
    const { step, shown } = measureRail(el)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setVisible(shown)
    setIndex(atEnd ? count - shown : Math.round(el.scrollLeft / step))
  }, [count])
  // Mesure initiale et au redimensionnement (le nombre de cartes visibles change avec la largeur)
  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [sync])
  const go = (i: number) => {
    const { step, shown } = measureRail(ref.current)
    const target = Math.max(0, Math.min(count - shown, i))
    ref.current?.scrollTo({ left: target * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  return { ref, index, visible, onScroll: sync, go }
}

export default function Projects() {
  const t = useT()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  const { ref: railRef, index, visible, onScroll: onRailScroll, go } = useRail(others.length)
  const last = Math.max(0, others.length - visible)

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
          <div className="pj-rail-nav">
            <span className="pj-rail-count" aria-live="polite">
              <b>{visible > 1 ? `${index + 1}–${Math.min(others.length, index + visible)}` : index + 1}</b> / {others.length}
            </span>
            <button
              type="button"
              className="pj-rail-btn"
              onClick={() => go(index - 1)}
              disabled={index <= 0}
              aria-label={t(ui.projects.prev)}
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="pj-rail-btn"
              onClick={() => go(index + 1)}
              disabled={index >= last}
              aria-label={t(ui.projects.next)}
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
        <ul className="pj-grid" ref={railRef} onScroll={onRailScroll} aria-labelledby="projects-more">
          {others.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </ul>
        <div className="pj-rail-progress" aria-hidden="true">
          {others.map((p, i) => (
            <span key={p.slug} className={i >= index && i < index + visible ? 'is-on' : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}
