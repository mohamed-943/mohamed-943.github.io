import { useEffect } from 'react'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Projects from '../components/sections/Projects'
import Journey from '../components/sections/Journey'
import Skills from '../components/sections/Skills'
import Certifications from '../components/sections/Certifications'
import Contact from '../components/sections/Contact'
import { useLang, tr } from '../i18n'
import { ui } from '../i18n/ui'

export default function Home() {
  const lang = useLang()
  useEffect(() => {
    document.title = tr(ui.meta.homeTitle, lang)
  }, [lang])
  return (
    <>
      <Hero />
      <main id="contenu">
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  )
}
