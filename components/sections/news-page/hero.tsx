'use client'

import { COLORS } from '@/lib/constants'

export default function NewsHeroSection() {
  return (
    <section className="relative py-16 md:py-24 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-4xl mx-auto text-center">
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: COLORS.foreground }}
        >
          Latest News & Updates
        </h1>
        <p
          className="text-lg"
          style={{ color: COLORS.mutedForeground }}
        >
          Stay informed about Abrahaley&apos;s latest developments, achievements, and market insights
        </p>
      </div>
    </section>
  )
}
