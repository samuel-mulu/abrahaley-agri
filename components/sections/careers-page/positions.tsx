'use client'

import { COLORS } from '@/lib/constants'

const POSITIONS = [
  {
    title: 'Senior Supply Chain Manager',
    department: 'Operations',
    location: 'Addis Ababa, Ethiopia',
    type: 'Full-time',
    description: 'Lead our logistics and supply chain operations across East Africa.',
  },
  {
    title: 'Agricultural Quality Specialist',
    department: 'Quality Assurance',
    location: 'Addis Ababa, Ethiopia',
    type: 'Full-time',
    description: 'Ensure premium quality standards across all crops and processes.',
  },
  {
    title: 'International Sales Manager',
    department: 'Sales',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'Develop and manage B2B relationships with global buyers.',
  },
  {
    title: 'Sustainability Officer',
    department: 'Impact',
    location: 'Addis Ababa, Ethiopia',
    type: 'Full-time',
    description: 'Drive environmental and social impact initiatives.',
  },
  {
    title: 'Farm Operations Coordinator',
    department: 'Agriculture',
    location: 'Regional',
    type: 'Full-time',
    description: 'Coordinate farming activities with our network of partner farms.',
  },
  {
    title: 'Marketing Specialist',
    department: 'Marketing',
    location: 'Flexible / Remote',
    type: 'Full-time',
    description: 'Build brand awareness and develop marketing campaigns.',
  },
]

export default function PositionsSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Open Positions
          </h2>
          <p
            className="text-lg"
            style={{ color: COLORS.mutedForeground }}
          >
            Explore rewarding opportunities to make a global impact
          </p>
        </div>

        <div className="grid gap-6">
          {POSITIONS.map((position, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border transition-all hover-lift"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="flex-1">
                  <h3
                    className="text-xl font-semibold mb-2"
                    style={{ color: COLORS.foreground }}
                  >
                    {position.title}
                  </h3>
                  <p
                    className="text-sm mb-3"
                    style={{ color: COLORS.mutedForeground }}
                  >
                    {position.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={{
                        backgroundColor: COLORS.muted,
                        color: COLORS.foreground,
                      }}
                    >
                      {position.department}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={{
                        backgroundColor: COLORS.muted,
                        color: COLORS.foreground,
                      }}
                    >
                      {position.location}
                    </span>
                  </div>
                </div>
                <button
                  className="px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all"
                  style={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.primaryForeground,
                  }}
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
