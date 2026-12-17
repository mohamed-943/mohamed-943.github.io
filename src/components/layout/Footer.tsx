import { profile } from '../../data/profile'
import { useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { ArrowUpIcon } from '../Icons'

// Version injectée au build par la CI (vite.config.ts) : on sait toujours quel commit est en ligne.
declare const __BUILD_SHA__: string
declare const __BUILD_DATE__: string
declare const __BUILD_REPO__: string

const YEAR = new Date().getFullYear()

export default function Footer() {
  const lang = useLang()
  const t = useT()
  const sha = __BUILD_SHA__
  const date = new Date(__BUILD_DATE__).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          © {YEAR} {profile.name}. {t(ui.footer.built)}
        </p>
        <p className="footer-build">
          {ui.footer.version}{' '}
          {sha !== 'local' ? (
            <a href={`https://github.com/${__BUILD_REPO__}/commit/${sha}`} target="_blank" rel="noreferrer">
              {sha.slice(0, 7)}
            </a>
          ) : (
            t(ui.footer.local)
          )}{' '}
          · {date}
        </p>
        <a href="#top" className="icon-btn footer-top" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0 }))}>
          <ArrowUpIcon title={t(ui.footer.top)} />
        </a>
      </div>
    </footer>
  )
}
