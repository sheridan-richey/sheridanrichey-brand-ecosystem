// Part C handoff: Substack hero, signup placeholder, latest stories
const { test, expect } = require('@playwright/test');

test.describe('Part C handoff checks', () => {
  test('homepage hero links to Substack and About', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Watch the latest/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
    await expect(page.getByRole('link', { name: /About me/i })).toHaveAttribute('href', '/about');
    await expect(page.getByRole('link', { name: /ZAG overview/i })).toHaveCount(0);
  });

  test('signup section shows placeholder until Substack is live', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Get the next one by email' })).toBeVisible();
    await expect(page.getByTestId('substack-signup-placeholder')).toBeVisible();
  });

  test('latest stories section uses new subtitle', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Latest stories' })).toBeVisible();
    await expect(page.getByText("The latest things I'm testing.")).toBeVisible();
  });

  test('blog index leads with Substack notice', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.getByRole('link', { name: /New stories are on Substack/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
  });

  test('blog post includes compact signup block', async ({ page }) => {
    await page.goto('/blog/sleep-over-everything');
    await expect(page.getByTestId('substack-signup-placeholder')).toBeVisible();
  });

  test('document title matches handoff SEO copy', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Sheridan Richey \| What's Working, What's Not/);
  });
});