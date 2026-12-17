import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { marquee } from '../../data/skills'
import { paths, useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { asset } from '../../lib/asset'
import { stagger } from '../../lib/reveal'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from '../Icons'
import './hero.css'

export default function Hero() {
  const lang = useLang()
  const t = useT()

  return (
    <header className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-grid" />
        <span className="hero-blob hero-blob-1" />
        <span className="hero-blob hero-blob-2" />
      </div>

      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-badge" data-reveal style={stagger(0)}>
            <span className="status-dot" aria-hidden="true" />
            {t(profile.availability)}
          </p>
          <h1 className="hero-name" data-reveal style={stagger(1)}>
            {profile.name}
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
            <a className="btn btn-ghost" href={asset(profile.cv.ai)} download>
              <DownloadIcon /> {t(ui.hero.cvAi)}
            </a>
            <a className="btn btn-ghost" href={asset(profile.cv.data)} download>
              <DownloadIcon /> {t(ui.hero.cvData)}
            </a>
          </div>

          <div className="hero-meta" data-reveal style={stagger(5)}>
            <p className="hero-place">
              <PinIcon /> {profile.location} · {t(profile.mobility)}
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

        <div className="hero-visual" data-reveal style={stagger(2, 90)}>
          <div className="hero-photo">
            <img src={asset(profile.photo)} alt={profile.name} width={480} height={480} />
          </div>
          <p className="hero-chip hero-chip-1" aria-hidden="true">
            <span className="chip-dot" /> agents · RAG · MCP
          </p>
          <p className="hero-chip hero-chip-2" aria-hidden="true">
            <span className="chip-dot chip-dot-alert" /> human-in-the-loop
          </p>
          <p className="hero-chip hero-chip-3" aria-hidden="true">
            <span className="chip-dot" /> pipelines · IoT · cloud
          </p>
        </div>
      </div>

      {/* Bandeau des outils : défile lentement, s'arrête au survol, fixe si « réduire les animations » */}
      <div className="marquee" aria-label={t(ui.hero.stackLabel)}>
        <div className="marquee-track">
          <ul>
            {marquee.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <ul aria-hidden="true">
            {marquee.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
