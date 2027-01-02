import { Award, Building, Lightbulb } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

const aboutTitle = "About Sheridan Richey | What's Working, What's Not"
const aboutDescription =
  "Sheridan Richey is a CTO with 20+ years in software. He tests how AI can help us live better and actually be more human, and shares what's working and what's not."

export const metadata: Metadata = {
  title: { absolute: aboutTitle },
  description: aboutDescription,
  openGraph: {
    title: aboutTitle,
    description: aboutDescription,
    url: 'https://sheridanrichey.com/about',
    siteName: 'Sheridan Richey',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: aboutTitle,
    description: aboutDescription,
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 via-white to-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-phantom font-manrope sm:text-6xl">
              About <span className="gradient-text">Sheridan Richey</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-graphite font-manrope">
              Hi, I&apos;m Sheridan. I&apos;m 55. A few years ago, I got serious about how to live better. I learned all
              I could, tried it in my own life, and paid attention to what happened. It transformed how I live.
              I&apos;m still learning, and I&apos;m still evolving.
            </p>
            <div className="flex justify-center mt-8">
              <img
                src="/images/sheridan-website-photo.jpg"
                alt="Sheridan Richey"
                className="rounded-2xl shadow-xl w-64 h-80 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-phantom font-manrope sm:text-4xl">
                  My Journey
                </h2>
                <p className="mt-6 text-lg leading-8 text-graphite font-manrope">
                  I&apos;ve spent over two decades in executive leadership at companies including
                  AdvancedMD, SirsiDynix, Extensiv, and Henry Schein One. Today I serve as{' '}
                  <strong>CTO at OptConnect</strong>, where I focus on product strategy, AI adoption,
                  and building teams that ship.
                </p>
                <p className="mt-6 text-lg leading-8 text-graphite font-manrope">
                  AI is now part of how I work and how I live. It&apos;s helped me build a health plan I&apos;d stick
                  with, learn a new company faster, and make a gift for someone I love. It does a lot of the homework.
                  The listening, the choices, and the hard work are still mine.
                </p>
                <p className="mt-6 text-lg leading-8 text-graphite font-manrope">
                  I developed the <Link href="/zag-matrix" className="text-primary-600 font-semibold hover:text-primary-500">ZAG Matrix</Link>{' '}
                  (ZEN, ACT, GEM) as a practical way to think about clarity, momentum, and mastery when
                  conventional success stops feeling like enough. The blog is where I explore those
                  ideas in depth.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/blog" className="btn-primary">
                    Read the blog
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Contact
                  </Link>
                </div>
              </div>
              <div className="card">
                <h3 className="text-xl font-semibold text-phantom font-manrope mb-4">At a glance</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-phantom font-manrope">What I test</h4>
                      <p className="text-graphite font-manrope">
                        Health, work, time, and relationships, and where AI helps with each.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-phantom font-manrope">Executive leadership</h4>
                      <p className="text-graphite font-manrope">20+ years across SaaS product and engineering</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Building className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-phantom font-manrope">OptConnect</h4>
                      <p className="text-graphite font-manrope">Chief Technology Officer</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-phantom font-manrope">ZAG Matrix</h4>
                      <p className="text-graphite font-manrope">Framework for purpose-driven technologists</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
