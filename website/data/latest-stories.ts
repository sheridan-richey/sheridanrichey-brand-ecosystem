import { getAllPosts } from '@/lib/posts'

/**
 * Manually curated Substack stories for the homepage (title, ISO date, full URL).
 * When fewer than three entries exist, the homepage fills remaining slots from the blog.
 */
export type LatestStoryEntry = {
  title: string
  /** ISO date string, e.g. 2027-01-02 */
  date: string
  url: string
}

export const STORY_COUNT = 3

export const MANUAL_LATEST_STORIES: LatestStoryEntry[] = [
  {
    title: 'My Word for 2027: Younger',
    date: '2027-01-01',
    url: 'https://sheridanrichey.substack.com/p/my-word-for-2027-younger',
  },
]

function blogFallbackStories(): LatestStoryEntry[] {
  return getAllPosts()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, STORY_COUNT)
    .map((post) => ({
      title: post.title,
      date: post.date,
      url: `/blog/${post.slug}`,
    }))
}

/** Merges manual Substack entries with blog posts until three stories are shown. */
export function resolveLatestStories(): LatestStoryEntry[] {
  const manual = [...MANUAL_LATEST_STORIES]
  if (manual.length >= STORY_COUNT) {
    return manual.slice(0, STORY_COUNT)
  }
  const needed = STORY_COUNT - manual.length
  const manualUrls = new Set(manual.map((s) => s.url))
  const blogFill = blogFallbackStories().filter((s) => !manualUrls.has(s.url))
  return [...manual, ...blogFill.slice(0, needed)]
}