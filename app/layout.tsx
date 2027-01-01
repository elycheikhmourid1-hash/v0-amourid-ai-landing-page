import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, Syne, Noto_Sans_Arabic, Tajawal } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
})

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-noto-arabic',
})

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://aicoredigital.com'),
  title: {
    default: 'AICore Digital LLC — AI that assists. Humans that decide.',
    template: '%s | AICore Digital',
  },
  description:
    'AICore Digital LLC is a Richmond, Virginia company founded by Ely Cheikh Mourid. Supervised automation, case desks, and audit logs with a human in the loop. Arabic, French, and English.',
  keywords: [
    'AI automation Richmond',
    'supervised automation',
    'human in the loop',
    'AI customer support bot',
    'AICORE DIGITAL',
    'Ely Cheikh Mourid',
  ],
  authors: [{ name: 'Ely Cheikh Mourid', url: 'https://aicoredigital.com' }],
  creator: 'Ely Cheikh Mourid',
  publisher: 'AICore Digital LLC',
  alternates: { canonical: 'https://aicoredigital.com' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aicoredigital.com',
    siteName: 'AICore Digital LLC',
    title: 'AICore Digital LLC — AI that assists. Humans that decide.',
    description:
      'Supervised automation for companies. Instruction tools for institutions. Every decision logged.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AICore Digital' }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@aicoredigital',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0912',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AICore Digital LLC',
  url: 'https://aicoredigital.com',
  email: 'elycheikh@aicoredigital.com',
  founder: { '@type': 'Person', name: 'Ely Cheikh Mourid' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2927 Williamsburg Road',
    addressLocality: 'Henrico',
    addressRegion: 'VA',
    postalCode: '23231',
    addressCountry: 'US',
  },
  sameAs: ['https://www.linkedin.com/in/ely-cheikh-mourid-7150b12b2'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable} ${notoArabic.variable} ${tajawal.variable}`}>
      <body className="font-sans antialiased">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <LanguageProvider>
          <div id="content">{children}</div>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
