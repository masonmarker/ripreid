'use client'

import { Heart } from 'lucide-react'

export default function FooterSection() {
  return (
    <footer className="py-12 bg-forest-900 text-warmstone-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h3
            className="text-3xl md:text-4xl font-serif text-warmstone-100 mb-4"
          >
            Reid Wesley Marker
          </h3>
          <p className="text-warmstone-400 mb-6">
            2005 - 2025
          </p>
          <div className="flex items-center justify-center gap-2 text-warmstone-400 mb-8">
            <span className="w-12 h-px bg-warmstone-600" />
            <Heart className="w-4 h-4 text-ember-400" fill="currentColor" />
            <span className="w-12 h-px bg-warmstone-600" />
          </div>
          {/* <p className="text-warmstone-300 italic max-w-xl mx-auto mb-8">
            &ldquo;He had an infectious laugh, the heart of a lion, and the gentleness of a lamb.&rdquo;
          </p> */}
          <p className="text-warmstone-300 text-lg font-serif italic mb-2">
            &ldquo;Love you, bye.&rdquo;
          </p>
          {/* <p className="text-warmstone-500 text-sm">
            Forever loved. Never forgotten.
          </p> */}

          {/* Crawlable "about" block: names Reid fully and describes the site
              for search engines and first-time visitors. */}
          <div className="max-w-2xl mx-auto mt-10">
            <h4 className="text-warmstone-300 text-sm tracking-[0.2em] uppercase font-medium mb-3">
              About this memorial
            </h4>
            <p className="text-warmstone-400 text-sm leading-relaxed">
              reidmarker.com is the official memorial website for SPC Reid
              Wesley Marker (2005&ndash;2025), created by his family in loving
              memory of his life, his United States Army service, and his
              legacy. Read his story on the{' '}
              <a
                href="/"
                className="text-warmstone-300 underline hover:text-warmstone-100 transition-colors"
              >
                memorial homepage
              </a>{' '}
              and browse his photos and videos in the{' '}
              <a
                href="/gallery"
                className="text-warmstone-300 underline hover:text-warmstone-100 transition-colors"
              >
                memorial gallery
              </a>
              .
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-warmstone-700/50">
            <p className="text-warmstone-500 text-xs">
              Created with love by Reid&apos;s brother, Mason
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
