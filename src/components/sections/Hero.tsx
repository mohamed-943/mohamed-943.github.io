import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { marquee } from '../../data/skills'
import { paths, useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { asset } from '../../lib/asset'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/motion'
import { stagger } from '../../lib/reveal'
import { useTheme } from '../../lib/theme'
import type { AgentNetwork } from '../hero/network'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from '../Icons'
import { TechLogo } from '../TechLogo'
import { techIcon } from '../../lib/techIcons'
import './hero.css'

/**
 * Bannière : suit le thème du site (fond blanc en clair, nuit en sombre).
 * Au centre du réseau WebGL, la photo joue l'orchestrateur ; le réseau se forme à l'ouverture,
 * suit la souris et se disperse au défilement.
 */
export default function Hero() {
  const lang = useLang()
  const t = useT()
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const netRef = useRef<AgentNetwork | null>(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)

  // Bascule clair/sombre sans recréer la scène.
  useEffect(() => {
    themeRef.current = theme
    netRef.current?.setLight(theme === 'light')
  }, [theme])

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      let net: AgentNetwork | null = null
      let disposed = false
      const cleanups: (() => void)[] = []
      const state = { progress: reduced ? 1 : 0 }

      // L'anneau autour de la photo pulse quand un signal atteint le centre.
      const pulse = () =>
        ring.current?.animate(
          [
            { transform: 'scale(1)', opacity: 0.9 },
            { transform: 'scale(1.3)', opacity: 0 },
          ],
          { duration: 1400, easing: 'cubic-bezier(.16,1,.3,1)' },
        )

      // Three.js est chargé à part : le texte s'affiche sans attendre le WebGL.
      import('../hero/network').then(({ AgentNetwork }) => {
        if (disposed || !canvas.current) return
        try {
          net = new AgentNetwork(canvas.current, { reducedMotion: reduced, light: themeRef.current === 'light', onPulse: pulse })
          netRef.current = net
        } catch {
          root.current?.classList.add('no-webgl')
          return
        }
        net.setProgress(state.progress)
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? net?.start() : net?.stop()))
        io.observe(canvas.current)
        cleanups.push(() => io.disconnect())
      })

      const onMove = (e: PointerEvent) => net?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
      window.addEventListener('pointermove', onMove, { passive: true })
      cleanups.push(() => window.removeEventListener('pointermove', onMove))

      if (!reduced) {
        gsap
          .timeline({ delay: 0.1 })
          .to(state, { progress: 1, duration: 2.8, ease: 'power2.inOut', onUpdate: () => net?.setProgress(state.progress) })
          .from('.hero-photo', { scale: 0.4, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.35)

        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => net?.setScroll(self.progress),
        })
      }

      return () => {
        disposed = true
        cleanups.forEach((f) => f())
        net?.dispose()
        netRef.current = null
      }
    },
    { scope: root },
  )

  return (
    <header className="hero" id="top" ref={root}>
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-stage" aria-hidden="true">
        <canvas ref={canvas} className="hero-canvas" />
        <div className="hero-photo">
          <div className="hero-ring" ref={ring} />
          <img src={asset(profile.photo)} alt="" width={480} height={480} />
        </div>
      </div>

      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-badge" data-reveal style={stagger(0)}>
            <span className="status-dot" aria-hidden="true" />
            {t(profile.availability)}
          </p>
          <h1 className="hero-name" data-reveal style={stagger(1)}>
            Mohamed
            <br />
            Traoré
            <span className="hero-dot" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="hero-roles" data-reveal style={stagger(2)}>
            {ui.hero.roles}
          </p>
          <p className="hero-headline" data-reveal style={stagger(3)}>
            {t(profile.headline)}
          </p>

          <div className="hero-actions" data-reveal style={stagger(4)}>
            <Link className="btn btn-primary" to={paths.home(lang, 'projects')}>
              {t(ui.hero.seeProjects)} <ArrowIcon />
            </Link>
            {/* Les trois CV réunis dans un seul bloc : une ligne de boutons au lieu de deux */}
            <div className="hero-cv" role="group" aria-label={t(ui.hero.cvGroup)}>
              <span className="hero-cv-label" aria-hidden="true">
                <DownloadIcon /> <span className="hero-cv-short">{t(ui.hero.cvLabel)}</span>
                <span className="hero-cv-long">{t(ui.hero.cvGroup)}</span>
              </span>
              <a href={asset(profile.cv.dataIa)} download aria-label={t(ui.hero.cvDataIa)}>
                {t(ui.hero.cvShortDataIa)}
              </a>
              <a href={asset(profile.cv.ai)} download aria-label={t(ui.hero.cvAi)}>
                AI Engineer
              </a>
              <a href={asset(profile.cv.data)} download aria-label={t(ui.hero.cvData)}>
                Data Engineer
              </a>
            </div>
          </div>

          <div className="hero-meta" data-reveal style={stagger(5)}>
            <p className="hero-place">
              <PinIcon /> {t(profile.mobility)}
            </p>
            <div className="hero-social">
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon title="GitHub" />
              </a>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon title="LinkedIn" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau des outils avec leurs logos : défile lentement, s'arrête au survol, fixe si « réduire les animations » */}
      <div className="marquee" aria-label={t(ui.hero.stackLabel)}>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {marquee.map((m) => {
                const icon = techIcon(m)
                return (
                  <li key={m}>
                    {icon && <TechLogo icon={icon} />}
                    {m}
                  </li>
                )
              })}
            </ul>
          ))}
        </div>
      </div>
    </header>
  )
}
