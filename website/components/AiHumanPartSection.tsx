import Link from 'next/link'

/**
 * Homepage section: AI helps, human work remains (text-only blocks).
 */
export default function AiHumanPartSection() {
  return (
    <section className="border-t border-smoke bg-light-bg py-16 sm:py-20" aria-labelledby="ai-human-part-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2
          id="ai-human-part-heading"
          className="mx-auto max-w-3xl text-center font-manrope text-3xl font-bold text-phantom sm:text-4xl"
        >
          AI helped. The human part was still mine.
        </h2>
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          <li className="font-manrope text-base leading-relaxed text-graphite sm:text-lg">
            <span className="font-semibold text-phantom">
              <Link href="/blog/the-number-that-started-it-all" className="text-primary-600 underline underline-offset-2 hover:text-primary-500">
                My health.
              </Link>
            </span>{' '}
            AI helped me build a plan I&apos;d stick with. I still had to do the work. My LDL was 164 in July 2025 and 137
            in May 2026, with no cholesterol medication.
          </li>
          <li className="font-manrope text-base leading-relaxed text-graphite sm:text-lg">
            <span className="font-semibold text-phantom">A new job.</span> AI helped me find the themes in 36
            conversations. I still had to do the listening.
          </li>
          <li className="font-manrope text-base leading-relaxed text-graphite sm:text-lg">
            <span className="font-semibold text-phantom">My schedule.</span> I was planning by hand and managing AI on
            top of it. Now an AI agent handles a lot of the planning. I still decide what matters.
          </li>
        </ul>
      </div>
    </section>
  )
}