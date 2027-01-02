/**
 * Newest episode spotlight on the homepage. Set `url` when the Substack post is live.
 */
export const LATEST_EPISODE = {
  title: 'My Word for 2027: Younger',
  line: "What worked and what didn't in my year of Architect, and where AI helped.",
  imageSrc: '/images/wwwn-share-1200x630.png',
  imageAlt: "What's Working, What's Not with Sheridan Richey title slide",
  url: 'https://sheridanrichey.substack.com/p/my-word-for-2027-younger',
} as const

export const LATEST_EPISODE_OG_IMAGE = {
  path: LATEST_EPISODE.imageSrc,
  width: 1200,
  height: 630,
  alt: LATEST_EPISODE.imageAlt,
} as const

export const SITE_CANONICAL_URL = 'https://sheridanrichey.com'