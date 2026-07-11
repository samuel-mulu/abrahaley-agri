'use client'

import { COLORS } from '@/lib/constants'

export default function CareerHeroSection() {
  return (
    <section className="relative py-20 md:py-32 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-4xl mx-auto text-center">
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance"
          style={{ color: COLORS.foreground }}
        >
          Join Our Growing Team
        </h1>
        <p
          className="text-lg md:text-xl mb-8"
          style={{ color: COLORS.mutedForeground }}
        >
          Be part of a mission to transform African agriculture. We&apos;re building a team of passionate professionals dedicated to excellence, sustainability, and community impact.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            View Open Positions
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all border"
            style={{
              borderColor: COLORS.border,
              color: COLORS.foreground,
            }}
          >
            Learn About Us
          </button>
        </div>
      </div>
    </section>
  )
}
