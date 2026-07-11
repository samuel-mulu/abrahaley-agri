'use client'

import { COLORS } from '@/lib/constants'

export default function InvestorHeroSection() {
  return (
    <section className="relative py-16 md:py-24 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-4xl mx-auto text-center">
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: COLORS.foreground }}
        >
          Investor Relations
        </h1>
        <p
          className="text-lg mb-8"
          style={{ color: COLORS.mutedForeground }}
        >
          Discover investment opportunities in Africa&apos;s fast-growing agricultural export sector
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            Download Pitch Deck
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all border"
            style={{
              borderColor: COLORS.border,
              color: COLORS.foreground,
            }}
          >
            Schedule Meeting
          </button>
        </div>
      </div>
    </section>
  )
}
