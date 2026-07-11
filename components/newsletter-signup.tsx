'use client'

import { useState } from 'react'
import { COLORS } from '@/lib/constants'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Newsletter signup:', email)
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-16 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-2xl mx-auto text-center">
        <h2
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ color: COLORS.foreground }}
        >
          Stay Updated
        </h2>
        <p
          className="text-lg mb-8"
          style={{ color: COLORS.mutedForeground }}
        >
          Subscribe to our newsletter for the latest news and insights from Abrahaley
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-6 py-3 rounded-lg border"
            style={{
              borderColor: COLORS.border,
              backgroundColor: COLORS.background,
              color: COLORS.foreground,
            }}
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-lg font-semibold transition-all whitespace-nowrap"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            {submitted ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>

        <p
          className="text-sm mt-4"
          style={{ color: COLORS.mutedForeground }}
        >
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
