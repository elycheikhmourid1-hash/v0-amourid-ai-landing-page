import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import type { Locale } from '@/lib/i18n/config'
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Space_Grotesk, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { LanguageProvider } from '@/lib/i18n'
import { SiteWidgets } from '@/components/site-widgets'
import { ViewTransitions } from '@/components/view-transitions'
import './globals.css'

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
})

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-kufi',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
})


export const metadata: Metadata = {
  metadataBase: new URL('https://aicoredigital.com'),
  title: {
    default: 'AICore Digital LLC — AI that assists. Humans that decide.',
    template: '%s | AICore Digital',
  },
  description:
    'AICore Digital LLC is a Virginia company founded by Ely Cheikh Mourid. AI that assists. Humans that decide. Arabic, French, and English.',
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
  alternates: {
    canonical: 'https://aicoredigital.com',
    languages: {
      en: 'https://aicoredigital.com/?lang=en',
      fr: 'https://aicoredigital.com/?lang=fr',
      ar: 'https://aicoredigital.com/?lang=ar',
    },
  },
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headerStore = await headers()
  const raw = headerStore.get('x-locale')
  const locale: Locale = raw === 'ar' || raw === 'fr' ? raw : 'en'
  const pathname = headerStore.get('x-pathname') || '/'
  const skip = locale === 'ar' ? 'تخطَّ إلى المحتوى' : locale === 'fr' ? 'Aller au contenu' : 'Skip to content'
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={`${plex.variable} ${plexArabic.variable} ${spaceGrotesk.variable} ${syne.variable}`}>
      <head>
        <link rel="alternate" hrefLang="en" href={`https://aicoredigital.com/en${pathname === '/' ? '' : pathname}`} />
        <link rel="alternate" hrefLang="fr" href={`https://aicoredigital.com/fr${pathname === '/' ? '' : pathname}`} />
        <link rel="alternate" hrefLang="ar" href={`https://aicoredigital.com/ar${pathname === '/' ? '' : pathname}`} />
        <link rel="alternate" hrefLang="x-default" href={`https://aicoredigital.com${pathname === '/' ? '' : pathname}`} />
      </head>
      <body className="font-sans antialiased">
        <a className="skip-link" href="#content">
          {skip}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <LanguageProvider initialLocale={locale}>
          <div id="content" className="pb-24">{children}</div>
          <ViewTransitions />
          <SiteWidgets />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
