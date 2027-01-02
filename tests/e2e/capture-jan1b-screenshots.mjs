import { chromium } from '@playwright/test'

const base = process.env.SCREENSHOT_BASE_URL || 'http://127.0.0.1:3200'
const outDir = '/opt/cursor/artifacts'

async function neutralizeStickyHeader(page) {
  await page.addStyleTag({
    content: 'header.sticky { position: absolute !important; }',
  })
}

async function waitForHomeLazyContent(page) {
  await page.locator('#latest-episode-heading').scrollIntoViewIfNeeded()
  await page.locator('[data-testid="latest-episode-section"] img').waitFor({ state: 'visible', timeout: 30000 })
  await page.locator('#substack-signup-heading').scrollIntoViewIfNeeded()
  await page.getByTestId('substack-signup-iframe').scrollIntoViewIfNeeded()
  const frame = page.frameLocator('[data-testid="substack-signup-iframe"]')
  await frame.getByPlaceholder(/Type your email/i).waitFor({ state: 'visible', timeout: 60000 })
  await page.getByRole('heading', { name: 'AI helped. The human part was still mine.' }).scrollIntoViewIfNeeded()
  await page.getByRole('heading', { name: 'Latest stories' }).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1500)
}

async function waitForAboutPhoto(page) {
  await page.locator('main img[alt="Sheridan Richey"]').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
}

async function capturePage(page, path, { width, height, name, beforeShot }) {
  await page.setViewportSize({ width, height })
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle', timeout: 120000 })
  await neutralizeStickyHeader(page)
  if (beforeShot) await beforeShot(page)
  await page.screenshot({ path: `${outDir}/${name}`, fullPage: true })
}

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })

await capturePage(page, '/', {
  width: 390,
  height: 844,
  name: 'home-phone-jan1b.png',
  beforeShot: waitForHomeLazyContent,
})
await capturePage(page, '/', {
  width: 1440,
  height: 900,
  name: 'home-computer-jan1b.png',
  beforeShot: waitForHomeLazyContent,
})
await capturePage(page, '/about', {
  width: 390,
  height: 844,
  name: 'about-phone-jan1b.png',
  beforeShot: waitForAboutPhoto,
})
await capturePage(page, '/about', {
  width: 1440,
  height: 900,
  name: 'about-computer-jan1b.png',
  beforeShot: waitForAboutPhoto,
})

await browser.close()
console.log('Wrote jan1b screenshots to', outDir)