// Tests de cohérence du contenu : la CI refuse un déploiement si une donnée est cassée.
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { projects } from './projects'
import { certifications } from './certifications'
import { experiences } from './experience'
import { profile } from './profile'
import { skills } from './skills'
import { ui } from '../i18n/ui'
import { switchLangPath, tr } from '../i18n'

const pub = (p: string) => fileURLToPath(new URL(`../../public/${p.replace(/^\//, '')}`, import.meta.url))

/** Parcourt un objet et renvoie le chemin de chaque texte { fr, en } incomplet. */
function missingTranslations(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((v, i) => missingTranslations(v, `${path}[${i}]`))
  if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>
    const keys = Object.keys(o)
    if (keys.length === 2 && 'fr' in o && 'en' in o) {
      if (typeof o.fr === 'function' && typeof o.en === 'function') return []
      return typeof o.fr === 'string' && typeof o.en === 'string' && o.fr.trim() && o.en.trim() ? [] : [path]
    }
    return keys.flatMap((k) => missingTranslations(o[k], path ? `${path}.${k}` : k))
  }
  return []
}

describe('traductions', () => {
  it.each([
    ['projets', projects],
    ['expériences', experiences],
    ['compétences', skills],
    ['profil', profile],
    ['interface', ui],
  ] as const)('%s : chaque texte existe en français et en anglais', (_, data) => {
    expect(missingTranslations(data)).toEqual([])
  })

  it('certifications : traduites (les dates peuvent être vides)', () => {
    const titles = certifications.map((c) => c.title)
    expect(missingTranslations(titles)).toEqual([])
  })

  it('le sélecteur de langue garde la même page', () => {
    expect(switchLangPath('/fr/', 'en')).toBe('/en/')
    expect(switchLangPath('/fr/projets/sentinel', 'en')).toBe('/en/projects/sentinel')
    expect(switchLangPath('/en/projects/sentinel', 'fr')).toBe('/fr/projets/sentinel')
  })

  it('les textes anglais des pages HTML générées (vite.config.ts) suivent ui.meta', () => {
    const config = readFileSync(fileURLToPath(new URL('../../vite.config.ts', import.meta.url)), 'utf8')
    expect(config).toContain(tr(ui.meta.homeTitle, 'en'))
    expect(config).toContain(tr(ui.meta.description, 'en'))
  })
})

describe('projets', () => {
  it('ont des slugs uniques et compatibles avec une URL', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/))
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s : le schéma ne référence que des nœuds existants', (_, p) => {
    const ids = new Set(p.pipeline.nodes.map((n) => n.id))
    expect(ids.size).toBe(p.pipeline.nodes.length)
    p.pipeline.edges.forEach(([a, b]) => {
      expect(ids, `arête ${a} → ${b}`).toContain(a)
      expect(ids, `arête ${a} → ${b}`).toContain(b)
    })
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s : contenu complet', (_, p) => {
    expect(tr(p.problem, 'fr').length).toBeGreaterThan(40)
    expect(tr(p.problem, 'en').length).toBeGreaterThan(40)
    expect(p.approach.length).toBeGreaterThan(0)
    expect(p.metrics.length).toBeGreaterThan(0)
    if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\//)
    if (p.credential) expect(p.credential.url).toMatch(/^https:\/\//)
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s : les captures déclarées existent dans public/', (_, p) => {
    p.screenshots.forEach((s) => {
      expect(existsSync(pub(s.src)), s.src).toBe(true)
      expect(tr(s.alt, 'fr').length, `texte alternatif de ${s.src}`).toBeGreaterThan(5)
      expect(tr(s.alt, 'en').length, `texte alternatif de ${s.src}`).toBeGreaterThan(5)
    })
  })

  it('au moins un projet est mis en avant', () => {
    expect(projects.some((p) => p.featured)).toBe(true)
  })
})

describe('profil', () => {
  it('les CV et la photo existent', () => {
    expect(existsSync(pub(profile.cv.ai))).toBe(true)
    expect(existsSync(pub(profile.cv.data))).toBe(true)
    expect(existsSync(pub(profile.cv.dataIa))).toBe(true)
    expect(existsSync(pub(profile.photo))).toBe(true)
  })
  it('a une adresse e-mail valide', () => {
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/)
  })
})

describe('certifications et expériences', () => {
  it('pas de certification en double', () => {
    const t = certifications.map((c) => tr(c.title, 'fr'))
    expect(new Set(t).size).toBe(t.length)
  })
  it('chaque expérience a au moins un point', () => {
    experiences.forEach((e) => expect(e.points.length).toBeGreaterThan(0))
  })
})
