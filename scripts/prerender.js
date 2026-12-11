// Inyecta el HTML renderizado en dist/index.html (EN) y dist/es/index.html (ES)
// para que crawlers y previews vean el contenido sin JS.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

const indexPath = path.join(root, 'dist/index.html')
const template = fs.readFileSync(indexPath, 'utf-8')
const placeholder = '<div id="root"></div>'
if (!template.includes(placeholder)) throw new Error('Root placeholder not found in dist/index.html')

const SITE = 'https://julianmzg.com.ar'

// Metadatos en espanol; cada par [buscar, reemplazar] debe existir en el template
const esHead = [
  ['<html lang="en" data-theme="light">', '<html lang="es" data-theme="light">'],
  [/<title>[^<]*<\/title>/, '<title>Julian Martinez Gomez | Director técnico de eventos (AV, rigging, MICE)</title>'],
  [/<meta name="description" content="[^"]*"/, '<meta name="description" content="Director técnico de eventos con más de 15 años en AV, rigging y escenarios para conciertos, festivales y eventos MICE: The Rolling Stones, Paul McCartney, Huawei."'],
  [`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}/es" />`],
  [/<meta property="og:title" content="[^"]*"/, '<meta property="og:title" content="Julian Martinez Gomez | Director técnico de eventos"'],
  [/<meta property="og:description" content="[^"]*"/, '<meta property="og:description" content="Más de 15 años dirigiendo AV, rigging y escenarios para conciertos, festivales y eventos corporativos. The Rolling Stones, Paul McCartney, Huawei."'],
  [`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}/es" />`],
  [/<meta property="og:image:alt" content="[^"]*"/, '<meta property="og:image:alt" content="Julian Martinez Gomez, director técnico de eventos"'],
  ['<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="es_ES" />'],
  ['<meta property="og:locale:alternate" content="es_ES" />', '<meta property="og:locale:alternate" content="en_US" />'],
  [/<meta name="twitter:title" content="[^"]*"/, '<meta name="twitter:title" content="Julian Martinez Gomez | Director técnico de eventos"'],
  [/<meta name="twitter:description" content="[^"]*"/, '<meta name="twitter:description" content="Más de 15 años dirigiendo AV, rigging y escenarios para conciertos, festivales y eventos corporativos."'],
  // Datos estructurados (JSON-LD) de la persona
  ['"jobTitle": "Technical Event Director",', '"jobTitle": "Director técnico de eventos",'],
  [/"description": "Technical event director[^"]*"/, '"description": "Director técnico de eventos con más de 15 años en AV, rigging y escenarios para conciertos, festivales y eventos corporativos (MICE)."'],
]

const applyHead = (html, replacements) => replacements.reduce((acc, [from, to]) => {
  const next = acc.replace(from, to)
  if (next === acc) throw new Error(`Head replacement not applied: ${from}`)
  return next
}, html)

const inject = (html, locale) => html.replace(placeholder, `<div id="root">${render(locale)}</div>`)

fs.writeFileSync(indexPath, inject(template, 'en'))

fs.mkdirSync(path.join(root, 'dist/es'), { recursive: true })
fs.writeFileSync(path.join(root, 'dist/es/index.html'), inject(applyHead(template, esHead), 'es'))

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('Prerendered dist/index.html and dist/es/index.html')
