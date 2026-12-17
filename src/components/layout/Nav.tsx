import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { paths, switchLangPath, useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { useTheme } from '../../lib/theme'
import { MoonIcon, SunIcon } from '../Icons'
import './nav.css'

const SECTIONS = ['about', 'projects', 'journey', 'skills', 'certifications', 'contact'] as const

/** Monogramme : un nœud central relié à trois agents, dont un en orange (la décision). */
const Mark = () => (
  <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.6" fill="none">
      <path d="M16 16 L6 8 M16 16 L26 9 M16 16 L17 27" opacity="0.55" />
      <circle cx="6" cy="8" r="3" />
      <circle cx="17" cy="27" r="3" />
    </g>
    <circle cx="26" cy="9" r="3.2" fill="var(--alert)" />
    <circle cx="16" cy="16" r="4.5" fill="var(--accent)" />
  </svg>
)

export default function Nav() {
  const lang = useLang()
  const t = useT()
  const { theme, toggle } = useTheme()
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState<string | null>(null)
  const last = useRef(0)
  const home = pathname === `/${lang}` || pathname === `/${lang}/`
  const other = lang === 'fr' ? 'en' : 'fr'

  // Barre discrète : fond au défilement, masquée en descendant, réaffichée en remontant.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      setHidden(y > 480 && y > last.current + 2)
      if (Math.abs(y - last.current) > 2) last.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Section visible : le lien correspondant est mis en évidence.
  useEffect(() => {
    if (!home) return
    const els = SECTIONS.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [home, lang])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => () => {
    setOpen(false)
    // Même ancre déjà dans l'adresse : le routeur ne bouge pas, on défile nous-mêmes.
    if (home && hash === `#${id}`) document.getElementById(id)?.scrollIntoView()
  }

  return (
    <nav
      className={`nav${hidden && !open ? ' is-hidden' : ''}${scrolled || open ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      aria-label={t(ui.nav.main)}
      // En haut de l'accueil, la barre est posée sur la bannière sombre : elle prend le thème sombre.
      data-theme={home && !scrolled && !open ? 'dark' : undefined}
    >
      <div className="nav-inner wrap">
        <Link to={paths.home(lang)} className="nav-brand" onClick={() => setOpen(false)}>
          <Mark />
          <span>Mohamed Traoré</span>
        </Link>

        <ul className="nav-links" id="nav-menu">
          {SECTIONS.map((id) => (
            <li key={id}>
              <Link to={paths.home(lang, id)} onClick={go(id)} aria-current={home && current === id ? 'true' : undefined}>
                {t(ui.nav[id])}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-tools">
          <Link
            className="nav-lang"
            to={switchLangPath(pathname, other) + hash}
            hrefLang={other}
            lang={other}
            aria-label={t(ui.nav.otherLang)}
            title={t(ui.nav.otherLang)}
            onClick={() => setOpen(false)}
          >
            <span aria-hidden="true">{other.toUpperCase()}</span>
          </Link>
          <button
            className="nav-icon"
            onClick={toggle}
            aria-label={t(theme === 'dark' ? ui.nav.toLight : ui.nav.toDark)}
            title={t(theme === 'dark' ? ui.nav.toLight : ui.nav.toDark)}
          >
            <span className="nav-theme" data-theme-icon={theme}>
              <SunIcon />
              <MoonIcon />
            </span>
          </button>
          <button className="nav-toggle" aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{t(open ? ui.nav.close : ui.nav.open)}</span>
            <span className="nav-burger" aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  )
}
