import type { Metadata } from 'next'
import AiHumanPartSection from '@/components/AiHumanPartSection'
import HeroSection from '@/components/HeroSection'
import LatestEpisodeSection from '@/components/LatestEpisodeSection'
import LatestStories from '@/components/LatestStories'
import SubstackSignup from '@/components/SubstackSignup'
import { LATEST_EPISODE_OG_IMAGE, SITE_CANONICAL_URL } from '@/data/latest-episode'
import Link from 'next/link'

const ogImageUrl = `${SITE_CANONICAL_URL}${LATEST_EPISODE_OG_IMAGE.path}`

export const metadata: Metadata = {
  openGraph: {
    images: [
      {
        url: ogImageUrl,
        width: LATEST_EPISODE_OG_IMAGE.width,
        height: LATEST_EPISODE_OG_IMAGE.height,
        alt: LATEST_EPISODE_OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [ogImageUrl],
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <LatestEpisodeSection />
      <SubstackSignup />
      <AiHumanPartSection />
      <LatestStories />
      <section className="border-t border-smoke bg-primary-500 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-manrope text-3xl font-bold text-white sm:text-4xl">
            Tell me what&apos;s working for you.
          </h2>
          <p className="mt-4 font-manrope text-lg text-white/90">I read every note.</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center rounded-lg bg-white px-6 py-3 font-manrope text-base font-semibold text-primary-600 shadow-sm transition-colors hover:bg-cloud"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  )
}