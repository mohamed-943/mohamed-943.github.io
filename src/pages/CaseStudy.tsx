import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects } from '../data/projects'
import { paths, tr, useLang, useT } from '../i18n'
import { ui } from '../i18n/ui'
import { asset } from '../lib/asset'
import { stagger } from '../lib/reveal'
import ProjectCover from '../components/covers/ProjectCover'
import PipelineDiagram from '../components/PipelineDiagram'
import { ArrowIcon, ArrowLeftIcon, BadgeIcon, GitHubIcon, LockIcon } from '../components/Icons'
import NotFound from './NotFound'
import { TechTag } from '../components/TechLogo'
import './case-study.css'

/** Étape numérotée de l'étude de cas. */
function Step({ id, n, title, wide, children }: { id: string; n: number; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className={`cs-step${wide ? ' cs-step-wide' : ''}`} aria-labelledby={id} data-reveal>
      <h2 id={id}>
        <span className="cs-num">{String(n + 1).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="cs-content">{children}</div>
    </section>
  )
}

export default function CaseStudy() {
  const { slug = '' } = useParams()
  const lang = useLang()
  const t = useT()
  const project = getProject(slug)

  const pageTitle = project ? `${tr(project.title, lang)} | Mohamed Traoré` : ''
  useEffect(() => {
    if (pageTitle) document.title = pageTitle
  }, [pageTitle])

  if (!project) return <NotFound />

  const idx = projects.findIndex((p) => p.slug === slug)
  const next = projects[(idx + 1) % projects.length]
  const steps = [
    { id: 'problem', title: t(ui.caseStudy.problem) },
    { id: 'approach', title: t(ui.caseStudy.approach) },
    { id: 'architecture', title: t(ui.caseStudy.architecture) },
    { id: 'results', title: t(ui.caseStudy.results) },
    { id: 'lessons', title: t(ui.caseStudy.lessons) },
  ]
  const step = (n: number) => ({ n, id: steps[n].id, title: steps[n].title })

  return (
    <main className="cs" id="contenu" key={slug}>
      <header className="cs-hero">
        <div className="cs-hero-bg" aria-hidden="true" />
        <div className="wrap">
          <Link to={paths.home(lang, 'projects')} className="cs-back">
            <ArrowLeftIcon /> {t(ui.caseStudy.back)}
          </Link>
          <div className="cs-head">
            <p className="cs-meta" data-reveal style={stagger(0)}>
              {t(project.period)} <span aria-hidden="true">·</span> {project.domains.map((d) => t(ui.domains[d])).join(', ')}
            </p>
            <h1 className="cs-title" data-reveal style={stagger(1)}>
              {t(project.title)}
            </h1>
            <p className="cs-summary" data-reveal style={stagger(2)}>
              {t(project.summary)}
            </p>
            <div className="cs-actions" data-reveal style={stagger(3)}>
              {project.repo && project.repoPublished ? (
                <a className="btn btn-primary" href={project.repo} target="_blank" rel="noreferrer">
                  <GitHubIcon /> {t(ui.caseStudy.code)}
                </a>
              ) : project.confidentiality ? (
                <p className="cs-note">
                  <LockIcon /> {t(project.confidentiality)}
                </p>
              ) : project.repo ? (
                <span className="btn btn-ghost" aria-disabled="true">
                  <GitHubIcon /> {t(ui.caseStudy.soon)}
                </span>
              ) : null}
              {project.credential && (
                <a className="btn btn-ghost" href={project.credential.url} target="_blank" rel="noreferrer">
                  <BadgeIcon /> {t(project.credential.label)}
                </a>
              )}
              {project.demo && (
                <a className="btn btn-ghost" href={project.demo} target="_blank" rel="noreferrer">
                  {t(ui.caseStudy.demo)}
                </a>
              )}
            </div>
          </div>
          <div className="cs-cover-wrap" data-reveal style={stagger(3)}>
            <ProjectCover kind={project.cover} className="cs-cover" />
          </div>
        </div>
      </header>

      <div className="wrap cs-layout">
        <aside className="cs-aside">
          <dl className="cs-facts card">
            <div>
              <dt>{t(ui.caseStudy.period)}</dt>
              <dd>{t(project.period)}</dd>
            </div>
            <div>
              <dt>{t(ui.caseStudy.context)}</dt>
              <dd>{t(project.context)}</dd>
            </div>
            <div>
              <dt>{t(ui.caseStudy.stack)}</dt>
              <dd>
                <ul className="tag-list">
                  {project.stack.map((s) => (
                    <TechTag key={s} name={s} />
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>

        <div className="cs-body">
          <Step {...step(0)}>
            <p className="cs-lead">{t(project.problem)}</p>
          </Step>

          <Step {...step(1)}>
            <ul className="cs-points">
              {project.approach.map((a, i) => (
                <li key={i}>{t(a)}</li>
              ))}
            </ul>
          </Step>

          <Step {...step(2)} wide>
            <PipelineDiagram pipeline={project.pipeline} />
          </Step>

          <Step {...step(3)}>
            <dl className="cs-metrics">
              {project.metrics.map((m, i) => (
                <div className="card" key={i}>
                  <dd>{t(m.value)}</dd>
                  <dt>{t(m.label)}</dt>
                </div>
              ))}
            </dl>
          </Step>

          {project.screenshots.length > 0 && (
            <section className="cs-step cs-step-wide" aria-label={t(ui.caseStudy.shots)} data-reveal>
              <h2>
                <span className="cs-num" aria-hidden="true">
                  ·
                </span>
                {t(ui.caseStudy.shots)}
              </h2>
              <div className="cs-shots">
                {project.screenshots.map((s) => (
                  <figure key={s.src}>
                    <img src={asset(s.src)} alt={t(s.alt)} loading="lazy" />
                    <figcaption>{t(s.alt)}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.lessons.length > 0 && (
            <Step {...step(4)}>
              <ul className="cs-points">
                {project.lessons.map((l, i) => (
                  <li key={i}>{t(l)}</li>
                ))}
              </ul>
            </Step>
          )}
        </div>
      </div>

      <div className="wrap">
        <div data-reveal>
          <Link to={paths.project(lang, next.slug)} className="cs-next card">
            <span className="cs-next-label">{t(ui.caseStudy.next)}</span>
            <span className="cs-next-title">
              {t(next.title)} <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}
