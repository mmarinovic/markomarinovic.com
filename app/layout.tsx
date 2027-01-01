import './globals.css'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Nav } from '@/components/layout/nav'
import { Footer } from '@/components/layout/footer'
import { KeyboardShortcuts } from '@/components/layout/keyboard-shortcuts'
import { siteUrl } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
}

const display = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700'],
  variable: '--font-display',
})

const sans = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
})

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" className="wrap" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <KeyboardShortcuts />
        <Analytics />
      </body>
      <GoogleAnalytics gaId="G-XGZYMZ7Y1J" />
    </html>
  )
}
