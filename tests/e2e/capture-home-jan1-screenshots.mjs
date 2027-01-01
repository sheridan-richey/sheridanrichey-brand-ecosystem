import { chromium } from '@playwright/test'

const base = process.env.SCREENSHOT_BASE_URL || 'http://127.0.0.1:3200'
const outDir = '/opt/cursor/artifacts'

async function waitForLazyContent(page) {
  await page.locator('#latest-episode-heading').scrollIntoViewIfNeeded()
  await page.locator('[data-testid="latest-episode-section"] img').waitFor({ state: 'visible', timeout: 30000 })
  await page.locator('#latest-episode-heading').scrollIntoViewIfNeeded()
  await page.locator('#substack-signup-heading').scrollIntoViewIfNeeded()
  await page.getByTestId('substack-signup-iframe').scrollIntoViewIfNeeded()
  const frame = page.frameLocator('[data-testid="substack-signup-iframe"]')
  await frame.getByPlaceholder(/Type your email/i).waitFor({ state: 'visible', timeout: 60000 })
  await page.getByRole('heading', { name: 'AI helped. The human part was still mine.' }).scrollIntoViewIfNeeded()
  await page.getByRole('heading', { name: 'Latest stories' }).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1500)
}

async function captureHome(page, { width, height, name }) {
  await page.setViewportSize({ width, height })
  await page.goto(`${base}/`, { waitUntil: 'networkidle', timeout: 120000 })
  await waitForLazyContent(page)
  await page.screenshot({ path: `${outDir}/${name}`, fullPage: true })
}

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })

await captureHome(page, { width: 390, height: 844, name: 'home-phone-jan1.png' })
await captureHome(page, { width: 1440, height: 900, name: 'home-computer-jan1.png' })

await browser.close()
console.log('Wrote', `${outDir}/home-phone-jan1.png`, 'and', `${outDir}/home-computer-jan1.png`)