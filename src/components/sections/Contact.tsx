import { useState, type FormEvent } from 'react'
import { profile } from '../../data/profile'
import { useLang, useT } from '../../i18n'
import { ui } from '../../i18n/ui'
import { asset } from '../../lib/asset'
import { CheckIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../Icons'
import './contact.css'

// Si VITE_FORMSPREE_ID est défini (fichier .env.local ou variable de CI), le formulaire envoie via Formspree.
// Sinon, il ouvre la messagerie du visiteur avec le message pré-rempli : aucun serveur nécessaire.
const FORMSPREE = import.meta.env.VITE_FORMSPREE_ID as string | undefined

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const lang = useLang()
  const t = useT()
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // React remet e.currentTarget à null une fois le gestionnaire terminé : on garde le formulaire avant le await.
    const form = e.currentTarget
    const data = new FormData(form)
    if (!FORMSPREE) {
      const subject = encodeURIComponent(String(data.get('subject') || t(ui.contact.defaultSubject)))
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) form.reset()
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ctc-panel card" data-reveal>
          <div className="ctc-intro">
            <p className="eyebrow">
              <span className="eyebrow-num">06</span> {t(ui.nav.contact)}
            </p>
            <h2 className="section-title" id="contact-title">
              {t(ui.contact.title)}
            </h2>
            <p className="section-lead">{t(ui.contact.lead)}</p>

            <button className="ctc-email" onClick={copy} aria-live="polite">
              <MailIcon />
              {/* Coupure possible avant « @ » : l'adresse reste entière sur petit écran */}
              <span className="ctc-address">
                {profile.email.split('@')[0]}
                <wbr />@{profile.email.split('@')[1]}
              </span>
              {copied ? (
                <span className="ctc-copy is-done">
                  <CheckIcon /> <span className="ctc-copy-label">{t(ui.contact.copied)}</span>
                </span>
              ) : (
                <span className="ctc-copy">
                  <CopyIcon /> <span className="ctc-copy-label">{t(ui.contact.copy)}</span>
                </span>
              )}
            </button>

            <ul className="ctc-links">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon /> GitHub
                </a>
              </li>
              <li>
                <a href={asset(profile.cv.dataIa)} download>
                  <DownloadIcon /> {t(ui.hero.cvDataIa)}
                </a>
              </li>
              <li>
                <a href={asset(profile.cv.ai)} download>
                  <DownloadIcon /> {t(ui.hero.cvAi)}
                </a>
              </li>
              <li>
                <a href={asset(profile.cv.data)} download>
                  <DownloadIcon /> {t(ui.hero.cvData)}
                </a>
              </li>
            </ul>
            <p className="ctc-phone">
              {t(ui.contact.phone)} <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            </p>
          </div>

          <form className="ctc-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="f-name">{t(ui.contact.name)}</label>
              <input id="f-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="f-email">{t(ui.contact.email)}</label>
              <input id="f-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="f-subject">{t(ui.contact.subject)}</label>
              <input id="f-subject" name="subject" placeholder={t(ui.contact.subjectPh)} />
            </div>
            <div className="field">
              <label htmlFor="f-message">{t(ui.contact.message)}</label>
              <textarea id="f-message" name="message" rows={5} required />
            </div>
            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
              {t(status === 'sending' ? ui.contact.sending : ui.contact.send)}
            </button>
            <p className="ctc-status" role="status">
              {status === 'sent' && t(ui.contact.sent)}
              {status === 'error' && ui.contact.error[lang](profile.email)}
              {status === 'idle' && !FORMSPREE && t(ui.contact.mailtoHint)}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
