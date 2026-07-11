'use client'

import { useState } from 'react'
import { FAQCard } from '../cards'
import { COLORS } from '@/lib/constants'

const FAQS = [
  {
    question: 'What products do you export?',
    answer:
      'We export premium Ethiopian agricultural products including coffee, pulses (lentils, chickpeas), spices, grains (teff, barley), and oilseeds. All products are certified organic and meet international quality standards.',
  },
  {
    question: 'How do you ensure product quality?',
    answer:
      'Each batch undergoes rigorous quality testing at multiple stages. We maintain certifications from international bodies and conduct regular audits of our farming partners to ensure consistent quality.',
  },
  {
    question: 'What is your minimum order quantity?',
    answer:
      'Minimum order quantities vary by product. Generally, bulk orders start at 5 tons, but we can discuss flexible arrangements for new partners. Contact our sales team for specific requirements.',
  },
  {
    question: 'Do you provide customized packaging?',
    answer:
      'Yes, we offer customized packaging solutions to meet your brand needs. We can work with you on labels, sizes, and packaging materials while maintaining food safety standards.',
  },
  {
    question: 'What certifications do your products have?',
    answer:
      'Our products carry certifications including Organic, Fair Trade, Kosher, Non-GMO, and various food safety certifications depending on the product. We maintain full traceability from farm to export.',
  },
  {
    question: 'How long is the delivery time?',
    answer:
      'Delivery times typically range from 4-8 weeks depending on destination and product availability. We offer competitive shipping rates through our established logistics network.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section style={{ backgroundColor: COLORS.card }} className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: COLORS.primary }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-lg" style={{ color: COLORS.muted }}>
            Have questions? We have answers.
          </p>
        </div>

        <div className="bg-white rounded-lg p-8" style={{ border: `1px solid ${COLORS.border}` }}>
          {FAQS.map((faq, index) => (
            <FAQCard
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
