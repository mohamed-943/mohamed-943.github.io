// Langues du site : chaque page existe en français (/fr/…) et en anglais (/en/…).
import { createContext, useContext } from 'react'

export type Lang = 'fr' | 'en'
export const LANGS: readonly Lang[] = ['fr', 'en']
export const isLang = (v: unknown): v is Lang => v === 'fr' || v === 'en'

/** Texte traduit, ou texte identique dans les deux langues (nom d'outil, sigle…). */
export type Txt = string | { readonly fr: string; readonly en: string }

/**
 * Typographie française : espace insécable avant « : ; ! ? » % $ € », après « « » et dans les milliers,
 * pour que la ponctuation ne parte jamais seule en début de ligne.
 */
const frTypo = (s: string) =>
  s
    .replace(/ ([:;!?»%$€])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    // milliers : « 100 000 » ne se coupe pas en deux
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')

/**
 * Trait d'union insécable quand une des deux parties est courte (e-commerce, LCB-FT, pré-rempli) :
 * évite « e- » ou « LCB- » seul en fin de ligne.
 */
const keepHyphens = (s: string) => s.replace(/(?<=(?:^|[^\p{L}])\p{L}{1,3})-(?=\p{L})|(?<=\p{L})-(?=\p{L}{1,3}(?:[^\p{L}]|$))/gu, '\u2011')

export const tr = (t: Txt, lang: Lang): string => {
  const s = keepHyphens(typeof t === 'string' ? t : t[lang])
  return lang === 'fr' ? frTypo(s) : s
}

export const LangContext = createContext<Lang>('fr')
export const useLang = () => useContext(LangContext)

/** Traducteur lié à la langue de la page : t(ui.nav.projects). */
export function useT() {
  const lang = useLang()
  return (t: Txt) => tr(t, lang)
}

/** Chemins localisés. */
export const paths = {
  home: (lang: Lang, section?: string) => `/${lang}/${section ? `#${section}` : ''}`,
  project: (lang: Lang, slug: string) => (lang === 'fr' ? `/fr/projets/${slug}` : `/en/projects/${slug}`),
}

/** Même page dans l'autre langue (sélecteur FR / EN). */
export function switchLangPath(pathname: string, to: Lang) {
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, '')
  const project = /^\/(projets|projects)\/([^/]+)/.exec(rest)
  if (project) return paths.project(to, project[2])
  return `/${to}${rest || '/'}`
}

const STORE_KEY = 'lang'
export const rememberLang = (lang: Lang) => {
  try {
    localStorage.setItem(STORE_KEY, lang)
  } catch {
    /* navigation privée : sans conséquence */
  }
}

/** Langue à utiliser sur « / » : choix mémorisé, sinon langue du navigateur, sinon français. */
export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem(STORE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* ignore */
  }
  if (typeof navigator !== 'undefined' && navigator.languages?.some((l) => l.toLowerCase().startsWith('fr'))) return 'fr'
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en')) return 'en'
  return 'fr'
}
