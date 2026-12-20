import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { LangContext, isLang, preferredLang, rememberLang, tr, type Lang } from './i18n'
import { ui } from './i18n/ui'
import { ScrollTrigger } from './lib/motion'
import { useRevealObserver } from './lib/reveal'
import { useCardSpotlight } from './lib/spotlight'

// Études de cas chargées à la demande : l'accueil n'embarque pas leur code (schémas, mise en page).
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const caseStudy = (
  <Suspense fallback={<main className="cs" id="contenu" />}>
    <CaseStudy />
  </Suspense>
)

/** À chaque changement de page : haut de page, ou ancre demandée (/fr/#projects). */
function RouteScroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // laisse le temps à la page d'accueil de se monter
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(t)
  }, [pathname])
  return null
}

/** Pages d'une langue : /fr/… ou /en/…. Fixe la langue du document et la mémorise. */
function LangLayout() {
  const { lang } = useParams()
  useEffect(() => {
    if (!isLang(lang)) return
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', tr(ui.meta.description, lang))
    rememberLang(lang)
  }, [lang])

  if (!isLang(lang)) return <Lost />
  return (
    <LangContext.Provider value={lang}>
      <Shell lang={lang}>
        <Outlet />
      </Shell>
    </LangContext.Provider>
  )
}

function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <a href="#contenu" className="skip-link">
        {tr(ui.nav.skip, lang)}
      </a>
      <Nav />
      <RouteScroll />
      {/* key : un changement de langue remonte la page, les animations repartent proprement */}
      <div key={lang}>{children}</div>
      <Footer />
    </>
  )
}

/** Adresse inconnue hors langue : page 404 dans la langue préférée du visiteur. */
function Lost() {
  const lang = preferredLang()
  return (
    <LangContext.Provider value={lang}>
      <Shell lang={lang}>
        <NotFound />
      </Shell>
    </LangContext.Provider>
  )
}

/** Anciennes adresses sans langue (/projets/xxx) : redirigées vers la version française. */
function LegacyProject() {
  const { slug } = useParams()
  return <Navigate to={`/fr/projets/${slug}`} replace />
}

export default function App() {
  useRevealObserver()
  useCardSpotlight()
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${preferredLang()}/`} replace />} />
      <Route path="/projets/:slug" element={<LegacyProject />} />
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="projets/:slug" element={caseStudy} />
        <Route path="projects/:slug" element={caseStudy} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="*" element={<Lost />} />
    </Routes>
  )
}
