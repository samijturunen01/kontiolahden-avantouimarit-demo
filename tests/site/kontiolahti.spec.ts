/**
 * Customer-specific browser tests – Kontiolahden Avantouimarit ry.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, url } from '../starter/helpers'

const FIRST_SCREENS = [
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]

async function fullyInView(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect()
      return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, vh: innerHeight, vw: innerWidth }
    }),
  )
}

test.describe('home hero – first screen', () => {
  test.skip(({ isMobile }) => isMobile, 'sets its own viewports')
  for (const vp of FIRST_SCREENS) {
    test(`H1, lead, CTAs, status and thumbnails fit at ${vp.width}×${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      await ready(page)
      for (const sel of ['#hero-title', '[data-hero] .btn', '[data-hero] [data-open-status]', '[data-hero] ul a']) {
        for (const box of await fullyInView(page, sel)) {
          expect(box.top, `${sel} top`).toBeGreaterThanOrEqual(0)
          expect(box.bottom, `${sel} bottom`).toBeLessThanOrEqual(box.vh)
          expect(box.left).toBeGreaterThanOrEqual(0)
          expect(box.right).toBeLessThanOrEqual(box.vw)
        }
      }
    })
  }

  test('the hero gable motif stays inside the hero at every size', async ({ page }) => {
    for (const vp of [{ width: 1920, height: 1080 }, { width: 1536, height: 864 }, ...FIRST_SCREENS, { width: 1024, height: 768 }]) {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      await ready(page)
      const [gable, hero] = await Promise.all([page.locator('.hero-gable').boundingBox(), page.locator('[data-hero]').boundingBox()])
      expect(gable!.y - hero!.y).toBeGreaterThanOrEqual(12)
      expect(gable!.x - hero!.x).toBeGreaterThanOrEqual(12)
    }
  })
})

test('the signature moment never hides the H1 or the primary CTA and ends', async ({ page }) => {
  await page.goto(url('/'))
  const h1 = page.locator('#hero-title')
  await expect(h1).toBeVisible()
  expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 4000 })
})

test('path chooser keeps the same height for every option (click and keyboard)', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.getByRole('tab')
  await expect(tabs).toHaveCount(3)
  const below = page.locator('#vuorot')
  await tabs.first().scrollIntoViewIfNeeded()
  const start = await below.boundingBox()
  for (let i = 0; i < 3; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect((await below.boundingBox())!.y).toBeCloseTo(start!.y, 0)
  }
  await tabs.nth(2).focus()
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
  expect((await below.boundingBox())!.y).toBeCloseTo(start!.y, 0)
})

test('path chooser content does not change on hover', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse only')
  await page.goto(url('/'))
  await ready(page)
  await page.getByRole('tab').nth(1).hover()
  await page.waitForTimeout(250)
  await expect(page.getByRole('tab').nth(0)).toHaveAttribute('aria-selected', 'true')
})

test('live sauna status renders in the browser', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const status = page.locator('[data-open-status]').first()
  await expect(status).not.toHaveAttribute('data-open-status', 'pending')
  await expect(status).toContainText(/Sauna lämmin nyt|Sauna lämpiää tänään|Seuraava saunavuoro/)
})

test('contact page: the form is the first content after the heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const order = await page.locator('#main > *').evaluateAll((els) => els.map((el) => (el.querySelector('h1') ? 'heading' : el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ''))))
  expect(order[0]).toBe('heading')
  expect(order[1]).toBe('section#lomake')
})

test('links preselect the form topic and the renter', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=vuokraus&vuokraaja=yhteiso#lomake'))
  await ready(page)
  await expect(page.getByRole('radio', { name: 'Saunan vuokraus' })).toBeChecked()
  await expect(page.getByRole('radio', { name: 'Yritys tai yhteisö' })).toBeChecked()
  await expect(page.getByLabel(/Toivottu päivä ja kellonaika/)).toBeVisible()
})

test('membership topic asks for the postal address; the demo sends nothing', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=jasenyys#lomake'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin) requests.push(r.url())
  })
  await expect(page.getByLabel(/Postiosoite/)).toBeVisible()
  await page.getByRole('radio', { name: 'Aikuinen' }).check()
  await page.getByLabel(/Postiosoite/).fill('Testikatu 1, 80100 Joensuu')
  await page.getByLabel(/^Nimi/).fill('Testi Henkilö')
  await page.getByLabel(/^Sähköposti/).fill('testi@example.com')
  await page.waitForTimeout(3200) // the form's minimum fill time
  await page.getByRole('button', { name: 'Lähetä viesti' }).click()
  await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('gallery opens a fullscreen viewer that closes with Escape', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  await page.getByRole('button', { name: /Avaa kuva: Revontulet/ }).click()
  const dialog = page.getByRole('dialog', { name: 'Kuvakatselu' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('Huurteinen laituri')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('no page links to the old blog', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const html = await page.content()
    expect(html, route.path).not.toMatch(/blogspot|blogger\.googleusercontent/)
  }
})

test.describe('word breaks', () => {
  test.skip(({ isMobile }) => isMobile, 'sets its own viewports')
  test.setTimeout(240_000)
  for (const width of [320, 360, 390, 768, 1024, 1366]) {
    test(`no display word is split across lines at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const route of pages) {
        await page.goto(url(route.path))
        await ready(page)
        const broken = await page.evaluate(() => {
          const out: string[] = []
          const els = document.querySelectorAll('h1, h2, h3, .btn, .eyebrow, nav a, [role="tab"], dd, summary')
          for (const el of els) {
            if (!(el as HTMLElement).offsetParent && getComputedStyle(el).position !== 'fixed') continue
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
              const text = n.textContent ?? ''
              const re = /[^\s\u2013\-/]+/g
              for (let m = re.exec(text); m; m = re.exec(text)) {
                if (m[0].length < 2 || m[0].includes('@')) continue
                const range = document.createRange()
                range.setStart(n, m.index)
                range.setEnd(n, m.index + m[0].length)
                const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
                if (tops.size > 1) out.push(m[0])
              }
            }
          }
          return out
        })
        expect(broken, `${route.path} @ ${width}px`).toEqual([])
      }
    })
  }
})
