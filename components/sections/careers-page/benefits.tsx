'use client'

import { COLORS } from '@/lib/constants'

const BENEFITS = [
  {
    title: 'Competitive Salary',
    description: 'Industry-leading compensation packages',
  },
  {
    title: 'Health Insurance',
    description: 'Comprehensive health and wellness coverage',
  },
  {
    title: 'Professional Development',
    description: 'Training, certifications, and growth opportunities',
  },
  {
    title: 'Flexible Work',
    description: 'Remote and flexible arrangement options',
  },
  {
    title: 'Impact Mission',
    description: 'Work on projects that matter globally',
  },
  {
    title: 'Team Culture',
    description: 'Collaborative, diverse, and inclusive environment',
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Why Join Abrahaley
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="p-8 rounded-lg text-center transition-all hover-lift"
              style={{
                backgroundColor: COLORS.card,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: COLORS.foreground }}
              >
                {benefit.title}
              </h3>
              <p
                style={{ color: COLORS.mutedForeground }}
              >
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
