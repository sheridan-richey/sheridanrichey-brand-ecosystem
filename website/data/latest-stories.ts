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

export const MANUAL_LATEST_STORIES: LatestStoryEntry[] = [
  {
    title: 'My Word for 2027: Younger',
    date: '2027-01-01',
    url: 'https://sheridanrichey.substack.com/p/my-word-for-2027-younger',
  },
]