// Part A handoff: speaking hidden from footer, noindex, no Bring It Forward on key pages
const { test, expect } = require('@playwright/test');

test.describe('Part A handoff checks', () => {
  test('footer should not link to speaking', async ({ page }) => {
    await page.goto('/');
    const footerSpeaking = page.locator('footer a[href="/speaking"]');
    await expect(footerSpeaking).toHaveCount(0);
  });

  test('contact page should not link to speaking', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('main a[href="/speaking"]')).toHaveCount(0);
  });

  test('speaking page should have noindex robots meta', async ({ page }) => {
    await page.goto('/speaking');
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveCount(1);
    const content = await robots.getAttribute('content');
    expect(content).toMatch(/noindex/i);
  });

  test('about and homepage should not mention Bring It Forward', async ({ page }) => {
    for (const path of ['/', '/about']) {
      await page.goto(path);
      await expect(page.locator('main')).not.toContainText(/Bring It Forward/i);
    }
  });

  test('homepage latest section shows three newest posts by title', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Sleep Over Everything' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The Learning Tour' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The Number That Started It All' })).toBeVisible();
  });
});