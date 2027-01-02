/**
 * Prints JSON expectations for homepage latest stories and episode (stdout).
 * Invoked by homepage-expectations.js via npx tsx from website/ (tsconfig paths).
 */
import { resolveLatestStories, STORY_COUNT } from '../../../website/data/latest-stories.ts'
import { LATEST_EPISODE } from '../../../website/data/latest-episode.ts'

const payload = {
  storyCount: STORY_COUNT,
  stories: resolveLatestStories(),
  episode: {
    title: LATEST_EPISODE.title,
    line: LATEST_EPISODE.line,
    url: LATEST_EPISODE.url,
  },
}

process.stdout.write(JSON.stringify(payload))