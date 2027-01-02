import { chromium } from '@playwright/test'

const base = process.env.SCREENSHOT_BASE_URL || 'http://127.0.0.1:3200'
const outDir = '/opt/cursor/artifacts'

async function waitForSubstackEmbed(page) {
  await page.locator('#substack-signup-heading').scrollIntoViewIfNeeded()
  await page.getByTestId('substack-signup-iframe').scrollIntoViewIfNeeded()
  const frame = page.frameLocator('[data-testid="substack-signup-iframe"]')
  await frame.getByPlaceholder(/Type your email/i).waitFor({ state: 'visible', timeout: 60000 })
  await frame.getByRole('button', { name: /Subscribe/i }).waitFor({ state: 'visible', timeout: 15000 })
  await page.waitForTimeout(1500)
}

async function captureHome(page, { width, height, name }) {
  await page.setViewportSize({ width, height })
  await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await waitForSubstackEmbed(page)
  await page.screenshot({ path: `${outDir}/${name}`, fullPage: true })
}

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })

await captureHome(page, { width: 390, height: 844, name: 'ai-update-home-phone.png' })
await captureHome(page, { width: 1440, height: 900, name: 'ai-update-home-desktop.png' })

await browser.close()
console.log('Wrote', `${outDir}/ai-update-home-phone.png`, 'and', `${outDir}/ai-update-home-desktop.png`)