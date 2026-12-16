import type { Metadata } from 'next'
import GalleryPageClient from '@/components/GalleryPageClient'
import { getAllMedia, getMediaStats } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Photo & Video Gallery | Reid Marker Memorial',
  description:
    'Photos and videos celebrating the life of SPC Reid Wesley Marker — family, friends, his United States Army service, and adventures.',
  alternates: {
    canonical: 'https://reidmarker.com/gallery',
  },
}

export default function GalleryPage() {
  const { photos, videos } = getMediaStats()

  return (
    <GalleryPageClient
      media={getAllMedia()}
      photoCount={photos}
      videoCount={videos}
    />
  )
}
