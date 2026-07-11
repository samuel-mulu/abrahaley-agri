'use client'

import { Leaf, ShieldCheck, Handshake, Truck, Globe, Fingerprint, BarChart3, Headphones } from 'lucide-react'
import { COLORS } from '@/lib/constants'

const reasons = [
  {
    icon: Leaf,
    title: 'Sustainable Farming',
    description: 'We partner with local growers and regenerative methods to deliver crops that meet modern sustainability expectations.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Quality',
    description: 'Every shipment passes strict inspections and quality control to meet the needs of international buyers.',
  },
  {
    icon: Handshake,
    title: 'Fair Trade Commitment',
    description: 'Ethical sourcing ensures farmers are paid fairly and long-term partnerships are supported.',
  },
  {
    icon: Truck,
    title: 'Reliable Logistics',
    description: 'Proven export and logistics processes keep deliveries on schedule across global markets.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'We connect Ethiopian agricultural products to customers across Africa, Europe, the Middle East, and beyond.',
  },
  {
    icon: Fingerprint,
    title: 'Full Traceability',
    description: 'Every product can be traced from farm to shipment, giving buyers confidence in origin and quality.',
  },
  {
    icon: BarChart3,
    title: 'Consistent Supply',
    description: 'Long-standing farmer networks and reliable crop planning ensure steady availability.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Our team provides responsive customer service and support for every purchase and inquiry.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] mb-4" style={{ color: COLORS.secondary }}>
            Why Choose Abrahaley
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: COLORS.primary }}>
            Proven sourcing, quality, and global export expertise
          </h2>
          <p className="text-base md:text-lg leading-8" style={{ color: COLORS.mutedForeground }}>
            We combine trusted relationships with farmers, rigorous quality checks, and a transparent supply chain to meet buyers' expectations worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ animation: `fadeInUp 0.6s ease-out forwards`, animationDelay: `${index * 0.06}s` }}
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: COLORS.foreground }}>
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: COLORS.mutedForeground }}>
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
