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

  test('signup section shows Substack embed iframe', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Get the next one by email' })).toBeVisible();
    const iframe = page.getByTestId('substack-signup-iframe').first();
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute('src', 'https://sheridanrichey.substack.com/embed');
    await expect(page.getByTestId('substack-signup-placeholder')).toHaveCount(0);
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

  test('blog post includes compact Substack embed', async ({ page }) => {
    await page.goto('/blog/sleep-over-everything');
    const embed = page.getByTestId('substack-signup-embed');
    await expect(embed).toBeVisible();
    await expect(embed.getByTestId('substack-signup-iframe')).toHaveAttribute(
      'src',
      'https://sheridanrichey.substack.com/embed'
    );
  });

  test('document title matches handoff SEO copy', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Sheridan Richey \| What's Working, What's Not/);
  });
});