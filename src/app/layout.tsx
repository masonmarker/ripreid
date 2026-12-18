import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

// Self-hosted at build time and preloaded, so there is no blocking round trip
// to fonts.googleapis.com + fonts.gstatic.com before text can paint. On a phone
// that pair of cross-origin handshakes alone can cost several hundred ms.
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://reidmarker.com'),
  title: 'Reid Wesley Marker | Official Memorial Website',
  description:
    'Official memorial for SPC Reid Wesley Marker (2005–2025), U.S. Army Military Police. His life, service, photos, and the Sherando High School scholarship fund.',
  alternates: {
    canonical: 'https://reidmarker.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'a7jYhPvm4zVKzOhwbNnUg6ZcjsXwnH0AVRbWEWDw1_8',
  },
  openGraph: {
    type: 'profile',
    title: 'Reid Wesley Marker | Official Memorial Website',
    description:
      'Official memorial for SPC Reid Wesley Marker (2005–2025), U.S. Army Military Police. His life, service, photos, and the Sherando High School scholarship fund.',
    url: 'https://reidmarker.com',
    siteName: 'Reid Marker Memorial',
    firstName: 'Reid',
    lastName: 'Marker',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reid Wesley Marker | Official Memorial Website',
    description:
      'Official memorial for SPC Reid Wesley Marker (2005–2025), U.S. Army Military Police. His life, service, photos, and the Sherando High School scholarship fund.',
  },
}

// Person + WebSite + AboutPage JSON-LD, emitted into the document so crawlers
// get the entity graph (and its sameAs corroborating sources) in the initial
// HTML. All three nodes carry distinct fragment @ids so parsers can link them
// instead of merging them into one.
const entitySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://reidmarker.com/#reid',
      name: 'Reid Wesley Marker',
      alternateName: [
        'Reid Marker',
        'Reid W. Marker',
        'Reid W Marker',
        'SPC Reid Marker',
        'SPC Reid Wesley Marker',
      ],
      givenName: 'Reid',
      additionalName: 'Wesley',
      familyName: 'Marker',
      url: 'https://reidmarker.com',
      image: 'https://reidmarker.com/pictures/service/IMG_2957.png',
      birthDate: '2005',
      deathDate: '2025-10-26',
      birthPlace: {
        '@type': 'Place',
        name: 'Winchester, Virginia',
      },
      deathPlace: {
        '@type': 'Place',
        name: 'Town of Orleans, Jefferson County, New York',
      },
      nationality: {
        '@type': 'Country',
        name: 'United States',
      },
      description:
        'SPC Reid Wesley Marker (2005-2025), U.S. Army Military Police Officer stationed at Fort Drum, NY from 2023 to 2025. He was laid to rest with full military honors at Arlington National Cemetery, section 36:804.',
      jobTitle: 'SPC U.S. Army Military Police Officer',
      memberOf: [
        {
          '@type': 'Organization',
          name: 'United States Army',
        },
        {
          '@type': 'Organization',
          name: 'U.S. Army Military Police Corps',
        },
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Sherando High School, Class of 2023',
      },
      award: 'Order of Marechaussee Steel Award',
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'Order of Marechaussee Steel Award',
      },
      parent: [
        { '@type': 'Person', name: 'David Edward Marker' },
        { '@type': 'Person', name: 'Brooke Nicole Blackwell' },
      ],
      sibling: [
        { '@type': 'Person', name: 'Mason David Marker' },
        { '@type': 'Person', name: 'Langdon Blackwell Marker' },
      ],
      sameAs: [
        'https://troopers.ny.gov/news/state-police-investigate-fatal-motor-vehicle-crash-jefferson-county',
        'https://www.nny360.com/top_stories/passenger-from-virginia-dies-in-jefferson-county-crash/article_0b233acb-6bcb-5a5b-a8db-d9811e00ef8a.html',
        'https://www.informnny.com/abc50-now/virginia-man-fatally-injured-in-orleans-crash/',
        'https://www.wwnytv.com/2025/10/27/town-orleans-crash-claims-life-virginia-man/',
        'https://cnycentral.com/news/local/passenger-from-virginia-killed-in-crash-after-driver-strikes-tree-jefferson-county-town-of-orleans-reid-w-marker-new-york-state-police',
        'https://ompsfuneralhome.com/obituary/reid-w-marker/',
        'https://www.legacy.com/us/obituaries/name/reid-marker-obituary?id=59923574',
        'https://www.winchesterstar.com/obituaries/reid-wesley-marker/article_23b51609-45a2-5cfd-9dc7-03e5e3e44e0a.html',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://reidmarker.com/#website',
      url: 'https://reidmarker.com',
      name: 'Reid Marker Memorial',
      alternateName: 'Official Memorial Website of Reid Wesley Marker',
      inLanguage: 'en',
      about: { '@id': 'https://reidmarker.com/#reid' },
    },
    {
      '@type': 'AboutPage',
      '@id': 'https://reidmarker.com/#about',
      url: 'https://reidmarker.com',
      name: 'Reid Marker - Official Memorial Website',
      isPartOf: { '@id': 'https://reidmarker.com/#website' },
      about: { '@id': 'https://reidmarker.com/#reid' },
      mainEntity: { '@id': 'https://reidmarker.com/#reid' },
      description:
        'The official dedicated legacy platform and repository of records honoring the life, service, and memory of Reid Wesley Marker.',
    },
  ],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // No maximumScale/userScalable limits: pinch-zoom must stay available.
  themeColor: '#2f362b',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entitySchema) }}
        />
        {children}
        <Analytics debug={false} />
        <Script
          src="https://chat.masonmarker.com/site-track.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
