import { Link } from 'react-router-dom'
import { paths, useLang, useT } from '../i18n'
import { ui } from '../i18n/ui'

export default function NotFound() {
  const lang = useLang()
  const t = useT()
  return (
    <main className="wrap not-found" id="contenu">
      <p className="eyebrow">404</p>
      <h1 className="section-title">{t(ui.notFound.title)}</h1>
      <p className="section-lead">{t(ui.notFound.text)}</p>
      <p>
        <Link className="btn btn-primary" to={paths.home(lang)}>
          {t(ui.notFound.back)}
        </Link>
      </p>
    </main>
  )
}
