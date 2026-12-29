import Link from 'next/link'
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react'
import { getAllPosts } from '@/lib/posts'
import { MANUAL_LATEST_STORIES, type LatestStoryEntry } from '@/data/latest-stories'

const STORY_COUNT = 3

function formatStoryDate(dateInput: string): string {
  return new Date(dateInput).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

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

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

export default function LatestStories() {
  const stories = resolveLatestStories()

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-phantom sm:text-4xl font-manrope">
            Latest stories
          </h2>
          <p className="mt-4 text-lg leading-8 text-graphite font-manrope">
            The latest things I&apos;m testing.
          </p>
        </div>
        <ul className="mx-auto mt-16 max-w-3xl divide-y divide-smoke border border-smoke rounded-2xl bg-white shadow-sm">
          {stories.map((story) => {
            const external = isExternalUrl(story.url)
            const inner = (
              <>
                <span className="font-manrope text-lg font-semibold text-phantom group-hover:text-primary-600">
                  {story.title}
                </span>
                <span className="mt-1 flex items-center gap-2 font-manrope text-sm text-graphite">
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden />
                  {formatStoryDate(story.date)}
                  {external && <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />}
                </span>
              </>
            )
            return (
              <li key={`${story.url}-${story.date}`}>
                {external ? (
                  <a
                    href={story.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1 px-6 py-5 transition-colors hover:bg-light-bg sm:flex-row sm:items-center sm:justify-between"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    href={story.url}
                    className="group flex flex-col gap-1 px-6 py-5 transition-colors hover:bg-light-bg sm:flex-row sm:items-center sm:justify-between"
                  >
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/blog" className="btn-primary inline-flex items-center">
            View the blog archive
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}