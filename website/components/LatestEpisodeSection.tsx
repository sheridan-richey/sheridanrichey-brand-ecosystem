import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { LATEST_EPISODE } from '@/data/latest-episode'

const watchButtonBase =
  'inline-flex items-center rounded-lg px-6 py-3 font-manrope text-base font-semibold shadow-sm transition-colors'

/**
 * Homepage spotlight for the newest show episode (title slide, copy, Watch CTA).
 */
export default function LatestEpisodeSection() {
  const { title, line, imageSrc, imageAlt, url } = LATEST_EPISODE
  const hasUrl = url.length > 0

  return (
    <section
      className="border-t border-smoke bg-white py-16 sm:py-20"
      aria-labelledby="latest-episode-heading"
      data-testid="latest-episode-section"
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-smoke shadow-sm">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1200}
            height={630}
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
        </div>
        <h2
          id="latest-episode-heading"
          className="mt-8 text-center font-manrope text-2xl font-bold text-phantom sm:text-3xl"
        >
          {title}
        </h2>
        <p className="mt-4 text-center font-manrope text-lg leading-relaxed text-graphite">{line}</p>
        <div className="mt-8 flex justify-center">
          {hasUrl ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${watchButtonBase} bg-primary-600 text-white hover:bg-primary-500`}
            >
              Watch
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </a>
          ) : (
            <span
              className={`${watchButtonBase} cursor-not-allowed bg-cloud text-space`}
              aria-disabled="true"
            >
              Watch
              <ArrowRight className="ml-2 h-4 w-4 opacity-60" aria-hidden />
            </span>
          )}
        </div>
      </div>
    </section>
  )
}