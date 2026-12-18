import type { Metadata } from 'next'
import GalleryPageClient from '@/components/GalleryPageClient'
import { getAllMedia, getMediaStats } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Photo & Video Gallery | Reid Wesley Marker Memorial',
  description:
    'Photos and videos celebrating the life of SPC Reid Wesley Marker — family, friends, his United States Army service, and adventures. Official memorial gallery.',
  keywords: [
    'Reid Marker photos',
    'Reid Wesley Marker gallery',
    'Reid Marker memorial gallery',
    'Reid Marker Army photos',
    'Reid Marker family',
  ],
  alternates: {
    canonical: 'https://reidmarker.com/gallery',
  },
}

export default function GalleryPage() {
  const { photos, videos } = getMediaStats()

  // Breadcrumbs + CollectionPage for the gallery route, so crawlers can place
  // it under the site graph defined in the root layout.
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://reidmarker.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gallery',
            item: 'https://reidmarker.com/gallery',
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://reidmarker.com/gallery#gallery',
        url: 'https://reidmarker.com/gallery',
        name: 'Reid Marker Photo & Video Gallery',
        isPartOf: { '@id': 'https://reidmarker.com/#website' },
        about: { '@id': 'https://reidmarker.com/#reid' },
        description:
          'The complete photo and video gallery from the official memorial website of SPC Reid Wesley Marker.',
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <GalleryPageClient
        media={getAllMedia()}
        photoCount={photos}
        videoCount={videos}
      />
    </>
  )
}
