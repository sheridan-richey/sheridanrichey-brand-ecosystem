// Part C handoff: Substack hero, signup placeholder, latest stories
const { test, expect } = require('@playwright/test');

test.describe('Part C handoff checks', () => {
  test('homepage hero links to Substack and About', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'I test how AI can help us live better, more human lives.'
    );
    await expect(page.getByRole('link', { name: /Watch the latest/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
    await expect(page.getByRole('link', { name: /About me/i })).toHaveAttribute('href', '/about');
    await expect(page.getByRole('link', { name: /ZAG overview/i })).toHaveCount(0);
  });

  test('AI human part section sits between signup and latest stories', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'AI helped. The human part was still mine.' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'My health.' })).toHaveAttribute(
      'href',
      '/blog/the-number-that-started-it-all'
    );
    await expect(page.getByText('A new job.')).toBeVisible();
    await expect(page.getByText('My schedule.')).toBeVisible();

    const order = await page.evaluate(() => {
      const signup = document.querySelector('[data-testid="substack-signup-embed"], [data-testid="substack-signup-placeholder"]');
      const aiSection = document.getElementById('ai-human-part-heading');
      const stories = document.evaluate(
        "//h2[contains(., 'Latest stories')]",
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue;
      const top = (el) => (el ? el.getBoundingClientRect().top : NaN);
      return { signup: top(signup?.closest('section') ?? signup), ai: top(aiSection), stories: top(stories) };
    });
    expect(order.signup).toBeLessThan(order.ai);
    expect(order.ai).toBeLessThan(order.stories);
  });

  test('signup section shows Substack embed iframe', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Get the next one by email' })).toBeVisible();
    await expect(page.getByText('What I tried, where AI helped, and where it didn')).toBeVisible();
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
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toContain('test how AI can help us live better, more human lives');
  });

  test('about page title matches handoff SEO copy', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle("About Sheridan Richey | What's Working, What's Not");
    const aboutDescription =
      "Sheridan Richey is a CTO with 20+ years in software. He tests how AI can help us live better, more human lives, and shares what's working and what's not.";
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', aboutDescription);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', aboutDescription);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', aboutDescription);
  });

  test('contact page should not link to speaking', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('main a[href="/speaking"]')).toHaveCount(0);
  });
});