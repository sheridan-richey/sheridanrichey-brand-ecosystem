// Part C handoff: Substack hero, signup placeholder, latest stories
const { test, expect } = require('@playwright/test');

test.describe('Part C handoff checks', () => {
  test('homepage hero links to Substack and About', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'I test how AI can help us live better and actually be more human.'
    );
    await expect(page.getByRole('link', { name: /Watch the latest/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
    await expect(page.getByRole('link', { name: /About me/i })).toHaveAttribute('href', '/about');
    await expect(page.getByRole('link', { name: /ZAG overview/i })).toHaveCount(0);
  });

  test('latest episode section sits between hero and signup', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'My Word for 2027: Younger' })).toBeVisible();
    await expect(
      page.getByText("What worked and what didn't in my year of Architect, and where AI helped.")
    ).toBeVisible();
    const watchLink = page.locator('[data-testid="latest-episode-section"] a', { hasText: 'Watch' });
    await expect(watchLink).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com/p/my-word-for-2027-younger'
    );
    await expect(watchLink).toHaveAttribute('target', '_blank');
    await expect(watchLink).toHaveAttribute('rel', /noopener/);

    const order = await page.evaluate(() => {
      const hero = document.querySelector('h1');
      const episode = document.querySelector('[data-testid="latest-episode-section"]');
      const signup = document.querySelector('[data-testid="substack-signup-embed"], [data-testid="substack-signup-placeholder"]');
      const top = (el) => (el ? el.getBoundingClientRect().top : NaN);
      return {
        hero: top(hero),
        episode: top(episode),
        signup: top(signup?.closest('section') ?? signup),
      };
    });
    expect(order.hero).toBeLessThan(order.episode);
    expect(order.episode).toBeLessThan(order.signup);
  });

  test('homepage og:image points at WWWN share PNG', async ({ page }) => {
    await page.goto('/');
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(ogImage).toBe('https://sheridanrichey.com/images/wwwn-share-1200x630.png');
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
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
    await expect(page.getByText('A short video about once a month. What I tried, where AI helped, and where it didn')).toBeVisible();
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

  test('latest stories list shows Substack premiere then top blog posts', async ({ page }) => {
    await page.goto('/');
    const storyLinks = page.locator('section:has(h2:text("Latest stories")) ul li a');
    await expect(storyLinks).toHaveCount(3);
    await expect(storyLinks.nth(0)).toContainText('My Word for 2027: Younger');
    await expect(storyLinks.nth(0)).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com/p/my-word-for-2027-younger'
    );
    await expect(storyLinks.nth(1)).toContainText('Sleep Over Everything');
    await expect(storyLinks.nth(1)).toHaveAttribute('href', '/blog/sleep-over-everything');
    await expect(storyLinks.nth(2)).toContainText('The Learning Tour');
    await expect(storyLinks.nth(2)).toHaveAttribute('href', '/blog/the-learning-tour');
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
    expect(description).toContain('test how AI can help us live better and actually be more human');
  });

  test('about page title matches handoff SEO copy', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle("About Sheridan Richey | What's Working, What's Not");
    const aboutDescription =
      "Sheridan Richey is a CTO with 20+ years in software. He tests how AI can help us live better and actually be more human, and shares what's working and what's not.";
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', aboutDescription);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', aboutDescription);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', aboutDescription);
  });

  test('contact page should not link to speaking', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('main a[href="/speaking"]')).toHaveCount(0);
  });
});