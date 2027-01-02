// tests/e2e/homepage.spec.js
const { test, expect } = require('@playwright/test');
const { expectLatestStoriesSection } = require('./helpers/latest-stories-ui');
const { getHomepageExpectations } = require('./helpers/homepage-expectations');

test.describe('Homepage Functionality', () => {
  test('homepage should load successfully with all sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('h1')).not.toHaveText(/404/i);
  });

  test('homepage should have Substack-led hero section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Watch the latest/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /About me/i })).toBeVisible();
  });

  test('homepage should have latest stories section', async ({ page, request }) => {
    await page.goto('/');

    await expect(page.getByText("The latest things I'm testing.")).toBeVisible();
    await expectLatestStoriesSection(page, request);
    const { storyCount } = getHomepageExpectations();
    expect(storyCount).toBe(3);
  });

  test('homepage should not promote newsletter signup', async ({ page }) => {
    await page.goto('/');

    const newsletterLinks = page.locator('a[href="/newsletter"], a:has-text("Newsletter")');
    await expect(newsletterLinks).toHaveCount(0);
  });

  test('homepage Get in touch should link to contact', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Get in touch/i }).click();
    await expect(page).toHaveURL(/\/contact/);
  });

  test('homepage should be responsive', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    await expect(page.locator('nav')).toBeVisible();

    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page.locator('nav')).toBeVisible();

    const mobileMenuButton = page.locator('button[aria-label="Open main menu"]');
    await expect(mobileMenuButton).toBeVisible();
  });

  test('homepage should have proper SEO elements', async ({ page }) => {
    await page.goto('/');

    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);

    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
  });
});
