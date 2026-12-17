import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const STORE_KEY = 'theme'
// Couleur de la barre du navigateur mobile, alignée sur --bg de chaque thème (tokens.css).
const BAR = { light: '#ffffff', dark: '#070b16' }

const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
const listeners = new Set<() => void>()

function apply(theme: Theme) {
  const root = document.documentElement
  // Pas de transitions de couleurs pendant le changement : bascule nette, sans éléments qui « traînent ».
  root.classList.add('theme-switching')
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
  listeners.forEach((l) => l())
}

/** Thème courant (posé avant le rendu par public/theme-init.js) et bascule mémorisée. */
export function useTheme() {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => 'dark' as Theme,
  )
  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORE_KEY, next)
    } catch {
      /* navigation privée : le choix vaut pour la session */
    }
    apply(next)
  }, [])
  return { theme, toggle }
}
