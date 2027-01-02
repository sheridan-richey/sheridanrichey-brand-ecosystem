import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Load Manrope font from Google Fonts
const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const siteTitle = "Sheridan Richey | What's Working, What's Not"
const siteDescription =
  "I'm 55, I'm a CTO, and I test how AI can help us live better and actually be more human. Then I tell you what's working and what's not."

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: 'Sheridan Richey, CTO, health, leadership, Substack, living well',
  authors: [{ name: 'Sheridan Richey' }],
  creator: 'Sheridan Richey',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: 'https://sheridanrichey.com',
    siteName: 'Sheridan Richey',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-light-bg to-white font-manrope">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <Analytics mode="production" />
      </body>
    </html>
  )
} 