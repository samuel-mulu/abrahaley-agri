'use client'

import { COLORS } from '@/lib/constants'
import { useState } from 'react'

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Get in Touch
          </h2>
          <p
            className="text-lg"
            style={{ color: COLORS.mutedForeground }}
          >
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-8 rounded-lg"
          style={{ backgroundColor: COLORS.card }}
        >
          <div className="mb-6">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: COLORS.foreground }}
              htmlFor="name"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border transition-colors"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.background,
                color: COLORS.foreground,
              }}
              placeholder="John Doe"
            />
          </div>

          <div className="mb-6">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: COLORS.foreground }}
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border transition-colors"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.background,
                color: COLORS.foreground,
              }}
              placeholder="john@example.com"
            />
          </div>

          <div className="mb-6">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: COLORS.foreground }}
              htmlFor="subject"
            >
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border transition-colors"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.background,
                color: COLORS.foreground,
              }}
            >
              <option value="">Select a subject</option>
              <option value="products">Product Inquiry</option>
              <option value="partnership">Partnership Opportunity</option>
              <option value="support">Customer Support</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="mb-8">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: COLORS.foreground }}
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-2 rounded-lg border transition-colors resize-none"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.background,
                color: COLORS.foreground,
              }}
              placeholder="Your message here..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold transition-all"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
