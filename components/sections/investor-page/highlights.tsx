'use client'

import { COLORS } from '@/lib/constants'

const HIGHLIGHTS = [
  {
    title: 'Market Size',
    value: '$2.8B',
    description: 'Ethiopian agricultural export market with 15% annual growth',
  },
  {
    title: 'Competitive Advantage',
    value: '40%',
    description: 'Lower production costs vs. competitors with premium quality',
  },
  {
    title: 'Growth Trajectory',
    value: '3X',
    description: 'Projected revenue growth over next 5 years',
  },
  {
    title: 'Sustainability ROI',
    value: '25%',
    description: 'Cost savings through sustainable farming practices',
  },
]

export default function HighlightsSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((highlight, index) => (
            <div
              key={index}
              className="p-8 rounded-lg text-center"
              style={{
                backgroundColor: COLORS.background,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <h3
                className="text-4xl font-bold mb-2"
                style={{ color: COLORS.primary }}
              >
                {highlight.value}
              </h3>
              <h4
                className="text-lg font-semibold mb-2"
                style={{ color: COLORS.foreground }}
              >
                {highlight.title}
              </h4>
              <p style={{ color: COLORS.mutedForeground }}>
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
