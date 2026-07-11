'use client'

import { COLORS } from '@/lib/constants'
import { useState } from 'react'

const FAQ_ITEMS = [
  {
    category: 'Products & Quality',
    items: [
      {
        question: 'What makes Abrahaley products unique?',
        answer: 'Our products are sourced from certified sustainable farms and undergo rigorous quality testing. We maintain direct relationships with farmers and ensure transparent, ethical practices throughout our supply chain.',
      },
      {
        question: 'Do you offer organic certification?',
        answer: 'Yes, many of our products are organic certified. We clearly label all certifications on product pages. Contact us for specific certification details on any product.',
      },
      {
        question: 'What is your minimum order quantity?',
        answer: 'Minimum order quantities vary by product. For wholesale inquiries, please contact our sales team at sales@abrahaley.com for customized quotes.',
      },
    ],
  },
  {
    category: 'Ordering & Shipping',
    items: [
      {
        question: 'How long does shipping take?',
        answer: 'Shipping times depend on destination. Typical international shipments take 2-4 weeks. We provide tracking information for all orders.',
      },
      {
        question: 'Do you ship to all countries?',
        answer: 'We currently ship to over 60 countries. Check our shipping page or contact us to confirm delivery to your location.',
      },
      {
        question: 'What are your payment terms?',
        answer: 'We accept various payment methods including bank transfers, letters of credit, and cards. For wholesale orders, we offer flexible payment terms.',
      },
    ],
  },
  {
    category: 'Sustainability & Impact',
    items: [
      {
        question: 'How do you ensure environmental sustainability?',
        answer: 'We implement regenerative agriculture practices, minimize water usage, and maintain soil health. Every purchase supports our community development initiatives.',
      },
      {
        question: 'What percentage of profits go to community development?',
        answer: 'We invest 5% of our profits directly into community programs including education, healthcare, and farmer training.',
      },
      {
        question: 'How can I learn more about your impact?',
        answer: 'Visit our Impact page for detailed statistics and case studies. Download our annual sustainability report for comprehensive information.',
      },
    ],
  },
  {
    category: 'Careers & Partnerships',
    items: [
      {
        question: 'Are you hiring?',
        answer: 'Yes! Check our Careers page for current openings. We&apos;re always interested in passionate professionals.',
      },
      {
        question: 'How can I become a distribution partner?',
        answer: 'Email partnerships@abrahaley.com with information about your business. We review partnership opportunities based on shared values and market fit.',
      },
    ],
  },
]

export default function FAQsSection() {
  const [openIndexes, setOpenIndexes] = useState<{ [key: string]: number | null }>({})

  const toggleFAQ = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`
    setOpenIndexes((prev) => ({
      ...prev,
      [key]: prev[key] === itemIndex ? null : itemIndex,
    }))
  }

  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-lg"
            style={{ color: COLORS.mutedForeground }}
          >
            Find answers to common questions about our products, services, and company
          </p>
        </div>

        <div className="space-y-12">
          {FAQ_ITEMS.map((category, catIndex) => (
            <div key={catIndex}>
              <h3
                className="text-2xl font-bold mb-6"
                style={{ color: COLORS.primary }}
              >
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.items.map((item, itemIndex) => {
                  const key = `${catIndex}-${itemIndex}`
                  const isOpen = openIndexes[key] === itemIndex
                  return (
                    <div
                      key={itemIndex}
                      className="rounded-lg border transition-all"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: isOpen ? COLORS.card : COLORS.background,
                      }}
                    >
                      <button
                        onClick={() => toggleFAQ(catIndex, itemIndex)}
                        className="w-full p-6 text-left font-semibold flex justify-between items-center transition-colors"
                        style={{ color: COLORS.foreground }}
                      >
                        {item.question}
                        <span className="ml-4 text-2xl">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div
                          className="px-6 pb-6 border-t"
                          style={{
                            borderColor: COLORS.border,
                            color: COLORS.mutedForeground,
                          }}
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-16 p-8 rounded-lg text-center"
          style={{
            backgroundColor: COLORS.card,
          }}
        >
          <h3
            className="text-xl font-semibold mb-3"
            style={{ color: COLORS.foreground }}
          >
            Didn&apos;t find what you&apos;re looking for?
          </h3>
          <p
            className="mb-6"
            style={{ color: COLORS.mutedForeground }}
          >
            Contact our support team for assistance
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-2 rounded-lg font-semibold transition-all"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}
