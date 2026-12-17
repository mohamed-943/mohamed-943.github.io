/// <reference types="vitest/config" />
import { copyFileSync, readFileSync } from 'node:fs'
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

const buildDate = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

// GitHub Pages ne connaît pas les routes React : 404.html = index.html pour que /projets/xxx fonctionne.
const spaFallback = (): Plugin => ({
  name: 'spa-fallback-404',
  apply: 'build',
  closeBundle() {
    const out = resolve(import.meta.dirname, 'dist')
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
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
  plugins: [react(), cspMeta(), spaFallback()],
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
