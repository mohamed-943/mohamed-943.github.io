import { useEffect, type CSSProperties } from 'react'

/**
 * Apparitions au défilement, sans bibliothèque : tout élément [data-reveal] reçoit
 * l'attribut data-in quand il entre dans l'écran (une seule fois). L'effet visuel est défini dans global.css
 * et neutralisé si le système demande de réduire les animations.
 * Les éléments ajoutés plus tard (filtre des certifications, changement de page) sont pris en compte.
 */
export function useRevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.setAttribute('data-in', '')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const watch = (root: ParentNode) => root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])').forEach((el) => io.observe(el))

    watch(document)
    const mo = new MutationObserver((records) => {
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (n.matches('[data-reveal]:not([data-in])')) io.observe(n)
          watch(n)
        }),
      )
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
}

/** Décalage d'apparition pour les listes : style={stagger(i)}. */
export const stagger = (i: number, step = 70) => ({ '--d': `${Math.min(i, 8) * step}ms` }) as CSSProperties
