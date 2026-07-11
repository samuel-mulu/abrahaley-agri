'use client'

import { COLORS } from '@/lib/constants'

const BENEFITS = [
  {
    title: 'Competitive Pricing',
    description: 'Wholesale rates tailored to your market volume and capacity',
  },
  {
    title: 'Quality Assurance',
    description: 'Guaranteed premium products with consistent specifications',
  },
  {
    title: 'Marketing Support',
    description: 'Co-branded materials and marketing assistance for your market',
  },
  {
    title: 'Logistics Support',
    description: 'Simplified shipping coordination and customs clearance support',
  },
  {
    title: 'Training & Documentation',
    description: 'Complete product knowledge and certification documentation',
  },
  {
    title: 'Dedicated Account Manager',
    description: 'Personal support for orders, inquiries, and business growth',
  },
]

export default function PartnershipBenefitsSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Partnership Benefits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="p-8 rounded-lg"
              style={{
                backgroundColor: COLORS.background,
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
              <p style={{ color: COLORS.mutedForeground }}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
