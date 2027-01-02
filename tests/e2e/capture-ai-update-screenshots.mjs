import { chromium } from '@playwright/test'

const base = process.env.SCREENSHOT_BASE_URL || 'http://127.0.0.1:3200'
const outDir = '/opt/cursor/artifacts'

async function capture(page, path, viewport, { waitForSubstack = false } = {}) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height })
  await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded', timeout: 60000 })

  if (waitForSubstack) {
    const iframe = page.getByTestId('substack-signup-iframe').first()
    await iframe.waitFor({ state: 'attached', timeout: 30000 })
    const frame = page.frameLocator('[data-testid="substack-signup-iframe"]').first()
    await frame.getByText("What's Working, What's Not").waitFor({ timeout: 60000 }).catch(() => {})
    await page.waitForTimeout(4000)
  } else {
    await page.waitForTimeout(1500)
  }

  await page.screenshot({ path: `${outDir}/${viewport.name}`, fullPage: true })
}

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })

await capture(page, '/', { width: 390, height: 844, name: 'ai-update-home-phone.png' }, { waitForSubstack: true })
await capture(page, '/', { width: 1440, height: 900, name: 'ai-update-home-desktop.png' }, { waitForSubstack: true })
await capture(page, '/about', { width: 390, height: 844, name: 'ai-update-about-phone.png' })
await capture(page, '/about', { width: 1440, height: 900, name: 'ai-update-about-desktop.png' })
await capture(page, '/contact', { width: 1440, height: 900, name: 'ai-update-contact-desktop.png' })

await browser.close()
console.log('Saved screenshots to', outDir)