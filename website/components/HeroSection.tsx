import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { SUBSTACK_HOME_URL } from '@/lib/substack'

/**
 * Homepage hero aligned with the Substack show positioning.
 */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-600">
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="mt-4 font-manrope text-4xl font-bold leading-tight text-white sm:text-5xl">
              I&apos;m exploring how to live better and actually be more human.
            </h1>
            <p className="mt-6 font-manrope text-lg leading-relaxed text-white/90 sm:text-xl">
              Hi, I&apos;m Sheridan. I want the next 30 years to be good ones. So I&apos;m trying things, with a little
              help from AI, and sharing what&apos;s working and what&apos;s not.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={SUBSTACK_HOME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3 font-manrope text-base font-semibold text-primary-600 shadow-sm transition-colors hover:bg-cloud"
              >
                Watch the latest
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <Link
                href="/about"
                className="font-manrope text-base font-semibold text-white/95 underline-offset-4 hover:underline"
              >
                About me
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/sheridan-website-photo.jpg"
                alt="Sheridan Richey"
                width={1200}
                height={1500}
                priority
                className="h-80 w-full object-cover object-top sm:h-96"
                sizes="(max-width: 1024px) 100vw, 384px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}