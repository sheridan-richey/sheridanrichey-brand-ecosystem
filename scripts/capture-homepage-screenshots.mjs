import { chromium } from '@playwright/test';
import path from 'path';

const port = process.env.E2E_PORT || '3100';
const base = `http://localhost:${port}`;
const label = process.argv[2] || 'preview';
const outDir = '/opt/cursor/artifacts';

const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'desktop', width: 1440, height: 900 },
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForSelector('h1', { timeout: 15000 });
  const file = path.join(outDir, `homepage-${label}-${vp.name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log('Wrote', file);
}

await browser.close();