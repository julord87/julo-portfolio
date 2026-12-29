import { test, expect } from '@playwright/test'

// Los iframes de Spotify y el script de analytics no existen en local: se cortan para no ensuciar la consola
test.beforeEach(async ({ page }) => {
  await page.route(/open\.spotify\.com|youtube-nocookie\.com|_vercel\/insights/, (route) => route.abort())
})

const collectErrors = (page) => {
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(msg.text())) errors.push(msg.text())
  })
  return errors
}

test('la home en ingles carga sin errores', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('/')
  await expect(page).toHaveTitle(/Technical Event Director/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('technical event director')
  await expect(page.locator('a[href^="https://wa.me/34640193285"]').first()).toBeVisible()
  expect(errors).toEqual([])
})

test('la version en espanol carga en espanol', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('/es/')
  await expect(page).toHaveTitle(/Director técnico de eventos/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('director técnico de eventos')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://julianmzg.com.ar/es')
  expect(errors).toEqual([])
})

test('las cards aparecen al hacer scroll', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('.card-2').first()
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveClass(/scroll-fade-in/)
  await expect(card).toBeVisible()
})

test('el modal de una card abre y cierra con X y con Esc', async ({ page }) => {
  await page.goto('/')
  const dialog = page.locator('dialog.modal-dialog')
  const openButton = page.getByRole('button', { name: /Watch video: Huawei/ })

  await openButton.scrollIntoViewIfNeeded()
  await openButton.click()
  await expect(dialog).toHaveAttribute('open', '')
  await expect(dialog.getByRole('heading', { level: 3 })).toContainText('Huawei')
  await expect(dialog.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toHaveCount(1)
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).not.toHaveAttribute('open', '')
  // Al cerrar se desmonta el iframe: el video no sigue sonando
  await expect(dialog.locator('iframe')).toHaveCount(0)

  await openButton.click()
  await expect(dialog).toHaveAttribute('open', '')
  await page.keyboard.press('Escape')
  await expect(dialog).not.toHaveAttribute('open', '')
})

test('el carrusel de recomendaciones cambia con los puntos', async ({ page }) => {
  await page.goto('/')
  const carousel = page.getByRole('region', { name: 'Testimonials' })
  await carousel.scrollIntoViewIfNeeded()
  const dots = carousel.locator('.quotes-dots button')
  await expect(dots).toHaveCount(3)
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true')

  await dots.nth(2).click()
  await expect(dots.nth(2)).toHaveAttribute('aria-current', 'true')
  await expect(carousel.locator('.quotes-slide').nth(2)).toBeInViewport()
})

test('el carrusel se desliza en movil', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo movil')
  await page.goto('/')
  const track = page.locator('.quotes-track')
  await track.scrollIntoViewIfNeeded()
  await track.evaluate((el) => el.scrollBy({ left: el.children[0].clientWidth }))
  await expect(page.locator('.quotes-carousel .quotes-dots button').nth(1)).toHaveAttribute('aria-current', 'true')
})

test('el cambio de tema se guarda', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light')
})

test('la pagina de privacidad existe y el footer la enlaza', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('footer a[href="/privacy"]')).toHaveCount(1)
  const res = await page.goto('/privacy.html')
  expect(res.status()).toBe(200)
  await expect(page.locator('#es h1')).toHaveText('Privacidad y aviso legal')
})

test('la seccion de diseno 3D carga el visor al acercarse', async ({ page }) => {
  const glb = []
  page.on('request', (r) => r.url().endsWith('.glb') && glb.push(r.url()))
  await page.goto('/')
  const section = page.locator('section[aria-labelledby="tech-design-title"]')
  await expect(section.locator('.stage-poster')).toHaveCount(1)
  expect(glb).toHaveLength(0)
  await section.locator('.stage-viewer').scrollIntoViewIfNeeded()
  // Sin GPU (CI) WebGL puede faltar: alcanza con que el visor monte y resuelva
  await expect(section.locator('.model-viewer-canvas[data-status="ready"], .model-viewer-canvas[data-status="error"]')).toHaveCount(1, { timeout: 30000 })
  expect(glb.length).toBeGreaterThan(0)
  await expect(section.getByRole('button', { name: 'Aerial' })).toHaveAttribute('aria-pressed', 'true')
})

test('el carrusel de eventos avanza con la flecha', async ({ page }) => {
  await page.goto('/')
  const carousel = page.getByRole('region', { name: 'Event productions' })
  await carousel.scrollIntoViewIfNeeded()
  const dots = carousel.locator('.events-dots button')
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true')
  await carousel.getByRole('button', { name: 'Next event' }).click()
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true')
  await expect(carousel.locator('.events-slide').nth(1)).toBeInViewport()
})

test('el selector muestra el plano 2D sobre el visor', async ({ page }) => {
  await page.goto('/es/')
  const toggle = page.getByRole('button', { name: 'Plano 2D' })
  await toggle.scrollIntoViewIfNeeded()
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.stage-viewer .stage-plot img')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Descargar DXF (CAD)' })).toBeVisible()
  await page.getByRole('button', { name: 'Modelo 3D' }).click()
  await expect(page.locator('.stage-plot')).toHaveCount(0)
})

test('el dossier se enlaza segun el idioma y existe', async ({ page, request }) => {
  await page.goto('/es/')
  const link = page.getByRole('link', { name: 'Descargar dossier (PDF)' })
  await expect(link).toHaveAttribute('href', '/Julian_Martinez_Dossier_ES.pdf')
  const res = await request.get('/Julian_Martinez_Dossier_ES.pdf')
  expect(res.status()).toBe(200)
})
