import fs from 'fs'
import path from 'path'
import { cache } from 'react'

export interface MediaItem {
  id: string
  label: string
  /** Descriptive alt text: per-file where the filename is meaningful, else a
      category-level description. */
  alt: string
  category: string
  type: 'photo' | 'video'
  src: string
}

const PHOTO_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif']
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.avi']
const CATEGORIES = ['family', 'friends', 'service', 'adventures'] as const

function toLabel(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

// Filenames that carry real meaning get hand-written alts. Everything else is
// a camera/upload name (img_*, timestamps, uuids, att.*, cm-*) and falls back
// to a category-level description, since individually captioning ~160 items
// is not practical.
const CUSTOM_ALTS: Record<string, string> = {
  'adventures/fishing_trip.png': 'Reid Marker on a fishing trip',
  'adventures/hunting.png': 'Reid Marker hunting',
  'adventures/reid_fishing.jpg': 'Reid Marker fishing',
  'family/arlington.jpg': 'Arlington National Cemetery, Reid Marker’s final resting place',
  'family/brothers.jpg': 'Reid Marker with his brothers Mason and Langdon',
  'family/childhood.png': 'Reid Marker as a child',
  'family/home.jpg': 'Reid Marker at home with family',
  'family/reid_and_mom.jpg': 'Reid Marker with his mother Brooke',
  'family/young_reid.png': 'Young Reid Marker',
  'friends/football.jpg': 'Reid Marker playing football at Sherando High School',
  'friends/school.png': 'Reid Marker at Sherando High School',
  'service/reid_military_main.jpeg': 'SPC Reid Marker in his U.S. Army uniform',
  'service/IMG_2957.png': 'SPC Reid Marker in his U.S. Army uniform',
}

const CATEGORY_ALTS: Record<string, { photo: string; video: string }> = {
  family: {
    photo: 'Reid Marker with his family',
    video: 'Video of Reid Marker with his family',
  },
  friends: {
    photo: 'Reid Marker with friends',
    video: 'Video of Reid Marker with friends',
  },
  service: {
    photo: 'Reid Marker during his U.S. Army service',
    video: 'Video of Reid Marker during his U.S. Army service',
  },
  adventures: {
    photo: 'Reid Marker outdoors',
    video: 'Video of Reid Marker outdoors',
  },
}

// Camera/upload naming patterns that carry no caption information.
const MACHINE_NAME =
  /^(img|pxl|dsc|screenshot|att\.|cm-|mimg|[0-9a-f]{6,}[-_][0-9a-f-]{4,}|\d{4}-\d{2}-\d{2}|\d{5,}_)/i

function altFor(category: string, filename: string, type: 'photo' | 'video'): string {
  const custom = CUSTOM_ALTS[`${category}/${filename}`]
  if (custom) return custom
  const base = filename.replace(/\.[^/.]+$/, '')
  if (MACHINE_NAME.test(base)) {
    return (CATEGORY_ALTS[category] ?? CATEGORY_ALTS.family)[type]
  }
  const label = toLabel(filename)
  return type === 'video'
    ? `Video of Reid Marker — ${label}`
    : `Reid Marker — ${label}`
}

function scan(
  dir: string,
  category: string,
  extensions: string[],
  type: 'photo' | 'video',
  prefix: string
): MediaItem[] {
  if (!fs.existsSync(dir)) return []

  const out: MediaItem[] = []
  for (const item of fs.readdirSync(dir).sort()) {
    const itemPath = path.join(dir, item)
    const stat = fs.statSync(itemPath)

    if (stat.isDirectory()) {
      out.push(...scan(itemPath, item, extensions, type, prefix))
    } else if (extensions.includes(path.extname(item).toLowerCase())) {
      out.push({
        id: `${prefix}/${category}/${item}`,
        label: toLabel(item),
        alt: altFor(category, item, type),
        category,
        type,
        // Encode the filename so anything URL-unsafe (spaces, #, ?) still
        // resolves rather than silently 404ing.
        src: `/${prefix}/${category}/${encodeURIComponent(item)}`,
      })
    }
  }
  return out
}

/**
 * Reads the media library off disk. Wrapped in React's `cache` so the repeated
 * calls across a single render (page + gallery + friend picks) hit the
 * filesystem once instead of three separate client-side `/api/media` round
 * trips, which is what the components used to do.
 */
export const getAllMedia = cache((): MediaItem[] => {
  const publicDir = path.join(process.cwd(), 'public')
  const media: MediaItem[] = []

  for (const category of CATEGORIES) {
    media.push(
      ...scan(
        path.join(publicDir, 'pictures', category),
        category,
        PHOTO_EXTENSIONS,
        'photo',
        'pictures'
      )
    )
  }

  for (const category of CATEGORIES) {
    media.push(
      ...scan(
        path.join(publicDir, 'videos', category),
        category,
        VIDEO_EXTENSIONS,
        'video',
        'videos'
      )
    )
  }

  return media
})

export const getMediaStats = cache(() => {
  const media = getAllMedia()
  const photos = media.filter((m) => m.type === 'photo').length
  const videos = media.filter((m) => m.type === 'video').length
  return { photos, videos, total: photos + videos }
})

/** Distinct "friends" items, so the two sections that show one don't collide. */
export function getFriendMedia(count: number): MediaItem[] {
  return getAllMedia()
    .filter((m) => m.category === 'friends')
    .slice(0, count)
}
