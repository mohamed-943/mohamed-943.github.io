// Appliqué avant l'affichage de la page, pour éviter un flash du mauvais thème.
// Fichier externe (et non script en ligne) : la politique CSP n'autorise que script-src 'self'.
// Couleurs de barre identiques à src/lib/theme.ts.
;(function () {
  var t
  try {
    t = localStorage.getItem('theme')
  } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  document.documentElement.dataset.theme = t
  var bar = document.querySelector('meta[name="theme-color"]')
  if (bar) bar.setAttribute('content', t === 'light' ? '#ffffff' : '#070b16')
})()
