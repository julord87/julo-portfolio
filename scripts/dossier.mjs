// Genera el dossier PDF (A4, 2 paginas, EN y ES) a partir de los datos del sitio.
// Uso: npm run dossier  -> public/Julian_Martinez_Dossier_EN.pdf y _ES.pdf
// No corre en el build de Vercel: los PDF se generan en local y se commitean.
import { chromium } from 'playwright'
import QRCode from 'qrcode'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as db from '../src/data/db.js'
import { esOverrides } from '../src/data/db.es.js'
import { WHATSAPP_NUMBER, LINKEDIN_URL } from '../src/data/contact.js'

const SITE = 'https://julianmzg.com.ar'
const PUBLIC = resolve('public')
// Data URL: con file:// el canvas queda "tainted" y no se puede recomprimir
const img = (p) => `data:image/webp;base64,${readFileSync(join(PUBLIC, p)).toString('base64')}`

const localize = (name, locale) =>
  locale === 'es' ? db[name].map((it) => ({ ...it, ...esOverrides[name]?.[it.id] })) : db[name]

// Primera oracion: suficiente para una linea de contexto por evento
const firstSentence = (text) => (text.match(/^(.+?[.!?])\s+[A-Z¿¡]/s)?.[1] ?? text).trim()

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const copy = {
  en: {
    role: 'Technical Event Director',
    tag: 'AV, rigging & MICE',
    location: 'Málaga, Spain · available to travel',
    numbers: [['15+', 'years in live events'], ['80+', 'festivals & mass events'], ['100,000', 'max. audience'], ['20', 'max. team size']],
    profile: 'Profile',
    featured: 'Featured productions',
    design: 'Stage & lighting design',
    designText: 'Every event is modelled in 3D before it is built: venue, staging, LED, PA and lighting rig with real GDTF fixtures and a working DMX patch. The 2D lighting plot (plan, elevation, patch) is generated from that model.',
    render: '3D model (Blender)',
    plot: '2D lighting plot (A3, DXF)',
    more: 'More productions',
    recommendation: 'Recommendation',
    cta: 'Videos, the interactive 3D model and the full CV:',
    file: 'Julian_Martinez_Dossier_EN.pdf',
  },
  es: {
    role: 'Director técnico de eventos',
    tag: 'AV, rigging y MICE',
    location: 'Málaga, España · disponibilidad para viajar',
    numbers: [['15+', 'años en eventos en vivo'], ['80+', 'festivales y eventos masivos'], ['100.000', 'público máximo'], ['20', 'personas a cargo (máx.)']],
    profile: 'Perfil',
    featured: 'Producciones destacadas',
    design: 'Diseño de escenario e iluminación',
    designText: 'Cada evento se modela en 3D antes de construirse: sala, escenario, LED, PA y rig de luces con equipos GDTF reales y un patch DMX funcional. El plano de luces en 2D (planta, alzado, patch) se genera desde ese modelo.',
    render: 'Modelo 3D (Blender)',
    plot: 'Plano de luces 2D (A3, DXF)',
    more: 'Más producciones',
    recommendation: 'Recomendación',
    cta: 'Videos, el modelo 3D interactivo y el CV completo:',
    file: 'Julian_Martinez_Dossier_ES.pdf',
  },
}

const phone = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5, 8)} ${WHATSAPP_NUMBER.slice(8)}`

const html = async (locale) => {
  const c = copy[locale]
  const area = localize('areaDb', locale)[2]
  const works = localize('techWorksDb', locale)
  const design = localize('techDesignDb', locale)[0]
  const quote = localize('quotesDb', locale)[0]
  const url = locale === 'es' ? `${SITE}/es` : SITE
  const qr = await QRCode.toDataURL(url, { margin: 0, width: 240, color: { dark: '#1f2937', light: '#ffffff' } })
  const featured = works.slice(0, 3)
  const rest = works.slice(3)

  const card = (w, big) => `
    <article class="${big ? 'feat' : 'mini'}">
      <img src="${img(w.img)}" alt="">
      <div>
        <h3>${esc(w.title)}</h3>
        <p class="sub">${esc(w.subtitle.replace(/^\/\s*/, ''))}</p>
        <p class="role">${esc(w.description.replace(/\s*\/$/, ''))}</p>
        ${big ? `<p class="txt">${esc(firstSentence(w.fullDescription))}</p>` : ''}
      </div>
    </article>`

  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>Julian Martinez Gomez - Dossier</title>
<style>
  @page { size: A4; margin: 0 }
  * { box-sizing: border-box; margin: 0; padding: 0 }
  body { font-family: Inter, Arial, sans-serif; color: #1f2937; font-size: 9.2pt; line-height: 1.42 }
  .page { width: 210mm; height: 297mm; padding: 14mm 15mm 12mm; position: relative; overflow: hidden; page-break-after: always }
  .page:last-child { page-break-after: auto }
  h2 { font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; color: #3d3d3d; margin: 0 0 3mm; display: flex; align-items: center; gap: 3mm }
  h2::before { content: ""; width: 5mm; height: 2.2mm; background: rgb(194,255,209); border: .5mm solid #3d3d3d; border-radius: 1mm }
  header { display: grid; grid-template-columns: 24mm 1fr auto; gap: 5mm; align-items: center; border-bottom: .7mm solid #3d3d3d; padding-bottom: 5mm }
  header img { width: 24mm; height: 24mm; border-radius: 50%; object-fit: cover; border: .7mm solid #3d3d3d }
  h1 { font-size: 22pt; line-height: 1.05; font-weight: 800; letter-spacing: -.01em }
  .lead { font-size: 11.5pt; font-weight: 700; margin-top: 1mm }
  .lead span { font-weight: 400; color: #475569 }
  .loc { color: #475569; margin-top: .8mm }
  .contact { text-align: right; font-size: 8.6pt; line-height: 1.6 }
  .contact b { font-weight: 700 }
  .numbers { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin: 6mm 0 }
  .numbers div { border-left: 1mm solid rgb(194,255,209); padding-left: 3mm }
  .numbers strong { display: block; font-size: 17pt; font-weight: 800; line-height: 1.1 }
  .numbers span { color: #475569; font-size: 8pt }
  .profile p { text-align: justify; color: #334155 }
  section { margin-top: 6mm }
  .feat { display: grid; grid-template-columns: 62mm 1fr; gap: 5mm; padding: 3.2mm; border: .6mm solid #3d3d3d; border-radius: 3mm; box-shadow: 1mm 1mm 0 rgb(194,255,209); margin-bottom: 4mm; background: #f4f4f4 }
  .feat img { width: 62mm; height: 38.75mm; object-fit: cover; border-radius: 2mm; display: block }
  h3 { font-size: 12pt; font-weight: 800; line-height: 1.15 }
  .sub { color: #64748b; font-size: 8pt; margin-top: .4mm }
  .role { font-weight: 700; margin-top: 1.6mm; font-size: 8.8pt }
  .txt { margin-top: 1.4mm; color: #334155 }
  .design { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm }
  .design figure img { width: 100%; height: 56mm; object-fit: cover; border-radius: 2mm; border: .5mm solid #3d3d3d; display: block }
  .design figure.plot img { object-fit: contain; background: #fff }
  figcaption { font-size: 7.6pt; color: #64748b; margin-top: 1mm }
  .design-txt { color: #334155; margin-bottom: 3mm }
  .stats { display: flex; gap: 6mm; margin-top: 2.5mm; font-size: 8pt; color: #475569 }
  .stats b { color: #1f2937; font-size: 10pt }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5mm }
  .mini img { width: 100%; height: 31mm; object-fit: cover; border-radius: 2mm; display: block; margin-bottom: 1.6mm }
  .mini h3 { font-size: 9.6pt }
  .mini .role { font-weight: 400; color: #475569; margin-top: .6mm; font-size: 8pt }
  blockquote { border-left: 1mm solid #3d3d3d; padding: 1mm 0 1mm 4mm; color: #334155; font-style: italic }
  cite { display: block; font-style: normal; font-weight: 700; color: #1f2937; margin-top: 1.5mm; font-size: 8.4pt }
  footer { position: absolute; left: 15mm; right: 15mm; bottom: 12mm; display: flex; align-items: center; gap: 5mm; border-top: .7mm solid #3d3d3d; padding-top: 4mm }
  footer img { width: 20mm; height: 20mm }
  footer p { font-size: 9pt }
  footer a { font-size: 13pt; font-weight: 800; color: #1f2937; text-decoration: none }
  .pnum { position: absolute; right: 15mm; bottom: 5mm; font-size: 7pt; color: #94a3b8 }
</style></head><body>
<div class="page">
  <header>
    <img src="${img('img/profile.webp')}" alt="">
    <div>
      <h1>Julian Martinez Gomez</h1>
      <p class="lead">${c.role} <span>· ${c.tag}</span></p>
      <p class="loc">${c.location}</p>
    </div>
    <div class="contact">
      <b>${SITE.replace('https://', '')}</b><br>
      WhatsApp ${phone}<br>
      ${LINKEDIN_URL.replace('https://www.', '').replace(/\/$/, '')}
    </div>
  </header>
  <div class="numbers">${c.numbers.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('')}</div>
  <div class="profile"><h2>${c.profile}</h2><p>${esc(area.description)}</p></div>
  <section><h2>${c.featured}</h2>${featured.map((w) => card(w, true)).join('')}</section>
  <span class="pnum">1 / 2</span>
</div>
<div class="page">
  <section style="margin-top:0">
    <h2>${c.design} · ${esc(design.title)} ${esc(design.subtitle.replace(/^\/\s*/, ''))}</h2>
    <p class="design-txt">${c.designText}</p>
    <div class="design">
      <figure><img src="${img(design.poster)}" alt=""><figcaption>${c.render}</figcaption></figure>
      <figure class="plot"><img src="${img(design.plot.image)}" alt=""><figcaption>${c.plot}</figcaption></figure>
    </div>
    <div class="stats">${design.stats.map((s) => `<span><b>${esc(s.value)}</b> ${esc(s.label)}</span>`).join('')}</div>
  </section>
  <section><h2>${c.more}</h2><div class="grid">${rest.map((w) => card(w, false)).join('')}</div></section>
  <section><h2>${c.recommendation}</h2>
    <blockquote>"${esc(quote.quote)}"<cite>${esc(quote.name)}</cite></blockquote>
  </section>
  <footer>
    <img src="${qr}" alt="">
    <div><p>${c.cta}</p><a href="${url}">${url.replace('https://', '')}</a></div>
  </footer>
  <span class="pnum">2 / 2</span>
</div>
</body></html>`
}

const browser = await chromium.launch()
const dir = mkdtempSync(join(tmpdir(), 'dossier-'))
for (const locale of ['en', 'es']) {
  const file = join(dir, `${locale}.html`)
  writeFileSync(file, await html(locale))
  const page = await browser.newPage()
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' })
  // Chromium incrusta las webp sin comprimir: se pasan a JPEG al tamaño de impresion (~250 dpi)
  await page.evaluate(async () => {
    const PX_PER_CSS = 250 / 96
    for (const el of document.querySelectorAll('img[src^="data:image/webp"]')) {
      const r = el.getBoundingClientRect()
      // contain: la imagen entera debe caber; cover: alcanza con llenar el marco
      const fit = getComputedStyle(el).objectFit === 'contain' ? Math.min : Math.max
      const k = Math.min(1, fit((r.width * PX_PER_CSS) / el.naturalWidth, (r.height * PX_PER_CSS) / el.naturalHeight))
      const cv = document.createElement('canvas')
      cv.width = Math.round(el.naturalWidth * k)
      cv.height = Math.round(el.naturalHeight * k)
      const ctx = cv.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, cv.width, cv.height)
      ctx.drawImage(el, 0, 0, cv.width, cv.height)
      el.src = cv.toDataURL('image/jpeg', 0.85)
      await el.decode()
    }
  })
  const out = join(PUBLIC, copy[locale].file)
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log('wrote', out)
  await page.close()
}
await browser.close()
