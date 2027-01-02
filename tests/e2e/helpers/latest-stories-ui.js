const { test, expect } = require('@playwright/test')
const {
  getHomepageExpectations,
  formatStoryDate,
  isExternalUrl,
  isValidStoryHref,
} = require('./homepage-expectations')

/**
 * Asserts the homepage Latest stories block matches data/latest-stories resolution.
 */
async function expectLatestStoriesSection(page, request) {
  const { storyCount, stories } = getHomepageExpectations()

  await expect(page.getByRole('heading', { name: 'Latest stories' })).toBeVisible()

  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Latest stories' }) })
  const storyLinks = section.locator('ul li a')
  await expect(storyLinks).toHaveCount(storyCount)

  for (let i = 0; i < stories.length; i += 1) {
    const expected = stories[i]
    expect(expected.title?.trim().length, `story ${i} title`).toBeGreaterThan(0)
    expect(expected.date?.trim().length, `story ${i} date`).toBeGreaterThan(0)
    expect(isValidStoryHref(expected.url), `story ${i} href`).toBe(true)

    const link = storyLinks.nth(i)
    await expect(link).toContainText(expected.title)
    await expect(link).toHaveAttribute('href', expected.url)
    await expect(link).toContainText(formatStoryDate(expected.date))

    if (!isExternalUrl(expected.url)) {
      const res = await request.get(expected.url)
      expect(res.status(), `GET ${expected.url}`).toBeLessThan(400)
    }
  }
}

/**
 * Asserts the homepage episode spotlight matches data/latest-episode.ts.
 */
async function expectLatestEpisodeSection(page) {
  const { episode } = getHomepageExpectations()
  const section = page.locator('[data-testid="latest-episode-section"]')

  await expect(section).toBeVisible()
  await expect(section.getByRole('heading', { level: 2 })).toHaveText(episode.title)
  await expect(section.getByText(episode.line)).toBeVisible()

  if (episode.url && episode.url.length > 0) {
    const watch = section.locator('a', { hasText: 'Watch' })
    await expect(watch).toHaveAttribute('href', episode.url)
    await expect(watch).toHaveAttribute('target', '_blank')
    await expect(watch).toHaveAttribute('rel', /noopener/)
    await expect(section.locator('[aria-disabled="true"]')).toHaveCount(0)
  } else {
    await expect(section.locator('[aria-disabled="true"]', { hasText: 'Watch' })).toBeVisible()
    await expect(section.locator('a', { hasText: 'Watch' })).toHaveCount(0)
  }
}

module.exports = { expectLatestStoriesSection, expectLatestEpisodeSection }