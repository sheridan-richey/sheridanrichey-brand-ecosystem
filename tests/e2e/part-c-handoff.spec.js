// Part C handoff: Substack hero, signup placeholder, latest stories
const { test, expect } = require('@playwright/test');
const {
  expectLatestEpisodeSection,
  expectLatestStoriesSection,
} = require('./helpers/latest-stories-ui');

test.describe('Part C handoff checks', () => {
  test('homepage hero links to Substack and About', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      "I'm exploring how to live better and actually be more human."
    );
    await expect(page.getByText("Hi, I'm Sheridan. I want the next 30 years to be good ones.")).toBeVisible();
    await expect(page.getByRole('link', { name: /Watch the latest/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
    await expect(page.getByRole('link', { name: /About me/i })).toHaveAttribute('href', '/about');
    await expect(page.getByRole('link', { name: /ZAG overview/i })).toHaveCount(0);
  });

  test('latest episode section sits between hero and signup', async ({ page }) => {
    await page.goto('/');
    await expectLatestEpisodeSection(page);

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

  test('latest stories list matches curated story data', async ({ page, request }) => {
    await page.goto('/');
    await expectLatestStoriesSection(page, request);
  });

  test('blog index shows Earlier Stories intro and Substack link', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.getByRole('heading', { level: 1, name: 'Earlier Stories' })).toBeVisible();
    await expect(page.getByText('These came before the show started.')).toBeVisible();
    await expect(page.getByRole('link', { name: /New stories are on Substack/i })).toHaveAttribute(
      'href',
      'https://sheridanrichey.substack.com'
    );
    await expect(page.getByText('New to ZAG?')).toHaveCount(0);
  });

  test('dad-2.0 credits Sean Hokanson at top and in author box', async ({ page }) => {
    await page.goto('/blog/dad-2.0');
    await expect(page.getByTestId('post-author-byline')).toHaveText('By Sean Hokanson');
    await expect(page.getByRole('link', { name: 'Sean on LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/sean-hokanson-5b46012/'
    );
  });

  test('Sheridan post shows Sheridan byline', async ({ page }) => {
    await page.goto('/blog/sleep-over-everything');
    await expect(page.getByTestId('post-author-byline')).toHaveText('By Sheridan Richey');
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
    expect(description).toBe(
      "I'm exploring how to live better and actually be more human, with a little help from AI. I share what's working and what's not."
    );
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

  test('about page opening matches wording spec', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByText("Hi, I'm Sheridan. I'm 55. A few years ago, I got serious about how to live better.")).toBeVisible();
  });

  test('contact page copy and subject options match wording spec', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByText("Tell me what's working for you, what isn't, or just say hello. I read every note.")).toBeVisible();
    await expect(page.getByText('Email is the best way to reach me. LinkedIn works too.')).toBeVisible();
    await expect(page.locator('main a[href="/speaking"]')).toHaveCount(0);
    const subject = page.locator('#subject');
    await expect(subject.locator('option', { hasText: 'Executive Coaching' })).toHaveCount(0);
    await expect(subject.locator('option', { hasText: 'Speaking Engagement' })).toHaveCount(0);
    await expect(subject.locator('option', { hasText: 'ZAG Matrix Workshop' })).toHaveCount(0);
    await expect(subject.locator('option', { hasText: 'Partnership Opportunity' })).toHaveCount(1);
    await expect(subject.locator('option', { hasText: 'General Inquiry' })).toHaveCount(1);
    await expect(page.locator('#message')).toHaveAttribute(
      'placeholder',
      "What's working, what isn't, or just say hello."
    );
  });
});