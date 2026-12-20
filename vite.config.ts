/// <reference types="vitest/config" />
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execSync } from 'node:child_process'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Commit déployé : fourni par la CI ou Docker (BUILD_SHA, sinon GITHUB_SHA), sinon lu dans Git, sinon « local ».
const sha = (() => {
  const fromEnv = process.env.BUILD_SHA || process.env.GITHUB_SHA
  if (fromEnv) return fromEnv
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
  } catch {
    return 'local'
  }
})()

// Date ISO : le pied de page la formate dans la langue de la page.
const buildDate = new Date().toISOString().slice(0, 10)

// GitHub Pages ne connaît pas les routes React. On écrit donc un index.html par adresse connue
// (/fr/, /en/, /fr/projets/<slug>/, /en/projects/<slug>/) : elles répondent en 200, avec la bonne
// langue dans <html lang>, au lieu de passer par 404.html. 404.html reste le filet pour le reste.
// Textes anglais repris de src/i18n/ui.ts (meta.homeTitle, meta.description).
const EN_META = {
  title: 'Mohamed Traoré | AI Engineer and Data Engineer',
  description:
    'AI & Big Data engineering student (HESTIM, double degree with INSA Lyon). Agentic AI systems and reliable, traceable, compliant data pipelines. Final-year internship from February 2027.',
}
const spaPages = (): Plugin => ({
  name: 'spa-pages',
  apply: 'build',
  closeBundle() {
    const out = resolve(import.meta.dirname, 'dist')
    const fr = readFileSync(resolve(out, 'index.html'), 'utf8')
    const en = fr
      .replace('<html lang="fr">', '<html lang="en">')
      .replace(/<title>[^<]*<\/title>/, `<title>${EN_META.title}</title>`)
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*/, `$1${EN_META.title}`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*/, `$1${EN_META.description}`)
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*/, `$1${EN_META.description}`)
    const slugs = [...readFileSync(resolve(import.meta.dirname, 'src/data/projects.ts'), 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map(
      (m) => m[1],
    )
    const write = (path: string, html: string) => {
      mkdirSync(resolve(out, path), { recursive: true })
      writeFileSync(resolve(out, path, 'index.html'), html)
    }
    write('fr', fr)
    write('en', en)
    slugs.forEach((s) => {
      write(`fr/projets/${s}`, fr)
      write(`en/projects/${s}`, en)
    })
    writeFileSync(resolve(out, '404.html'), fr)
  },
})

// GitHub Pages n'envoie pas les en-têtes de docker/security-headers.conf : on reprend la même CSP dans une balise <meta>.
// frame-ancestors est retiré car il n'a aucun effet dans une balise <meta> (et le navigateur le signale en console).
// Build uniquement : le serveur de développement Vite injecte des scripts inline que script-src 'self' bloquerait.
const cspMeta = (): Plugin => ({
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml() {
    const conf = readFileSync(resolve(import.meta.dirname, 'docker/security-headers.conf'), 'utf8')
    const policy = /Content-Security-Policy "([^"]+)"/.exec(conf)?.[1]
    if (!policy) throw new Error('Content-Security-Policy introuvable dans docker/security-headers.conf')
    const content = policy
      .split(';')
      .map((d) => d.trim())
      .filter((d) => d && !d.startsWith('frame-ancestors'))
      .join('; ')
    return [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content }, injectTo: 'head-prepend' }]
  },
})

export default defineConfig({
  // '/' pour un dépôt <utilisateur>.github.io ou un domaine perso ; '/nom-du-depot/' sinon.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), cspMeta(), spaPages()],
  define: {
    __BUILD_SHA__: JSON.stringify(sha),
    __BUILD_DATE__: JSON.stringify(buildDate),
    __BUILD_REPO__: JSON.stringify(process.env.GITHUB_REPOSITORY ?? 'mohamed-943/mohamed-943.github.io'),
  },
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    // Les polices ne sont jamais intégrées en data: — la politique CSP (font-src 'self') les bloquerait.
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf)$/.test(file) ? false : undefined),
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
