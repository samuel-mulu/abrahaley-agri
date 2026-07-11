'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { COLORS } from '@/lib/constants'

export default function QuotePage() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: '',
    products: [] as string[],
    quantity: '',
    deliveryTimeframe: '',
    message: '',
  })

  const PRODUCTS = [
    'Ethiopian Coffee',
    'Red Lentils',
    'Fenugreek',
    'Teff Grain',
    'Sesame Seeds',
    'Dried Chili Peppers',
    'Ethiopian Mustard',
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleProductChange = (product: string) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter((p) => p !== product)
        : [...prev.products, product],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Quote request submitted:', formData)
    // Reset form
    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      country: '',
      products: [],
      quantity: '',
      deliveryTimeframe: '',
      message: '',
    })
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ color: COLORS.foreground }}
              >
                Request a Quote
              </h1>
              <p
                className="text-lg"
                style={{ color: COLORS.mutedForeground }}
              >
                Get a customized quote for bulk orders of our premium agricultural products
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-lg"
              style={{ backgroundColor: COLORS.card }}
            >
              {/* Company Information */}
              <div className="mb-8">
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: COLORS.foreground }}
                >
                  Company Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="companyName"
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="country"
                    >
                      Country
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-8">
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: COLORS.foreground }}
                >
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="contactName"
                    >
                      Contact Name
                    </label>
                    <input
                      type="text"
                      id="contactName"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="email"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="phone"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Product Selection */}
              <div className="mb-8">
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: COLORS.foreground }}
                >
                  Products of Interest
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PRODUCTS.map((product) => (
                    <label
                      key={product}
                      className="flex items-center p-4 rounded-lg border cursor-pointer transition-colors"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: formData.products.includes(product)
                          ? COLORS.muted
                          : COLORS.background,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.products.includes(product)}
                        onChange={() => handleProductChange(product)}
                        className="mr-3"
                      />
                      <span style={{ color: COLORS.foreground }}>{product}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Order Details */}
              <div className="mb-8">
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: COLORS.foreground }}
                >
                  Order Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="quantity"
                    >
                      Estimated Quantity (tonnes)
                    </label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                      min="1"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: COLORS.foreground }}
                      htmlFor="deliveryTimeframe"
                    >
                      Desired Delivery Timeframe
                    </label>
                    <select
                      id="deliveryTimeframe"
                      name="deliveryTimeframe"
                      value={formData.deliveryTimeframe}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border"
                      style={{
                        borderColor: COLORS.border,
                        backgroundColor: COLORS.background,
                        color: COLORS.foreground,
                      }}
                    >
                      <option value="">Select timeframe</option>
                      <option value="immediate">Immediate (1-2 weeks)</option>
                      <option value="short">Short term (1 month)</option>
                      <option value="medium">Medium term (2-3 months)</option>
                      <option value="long">Long term (3-6 months)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mb-8">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: COLORS.foreground }}
                  htmlFor="message"
                >
                  Additional Information
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-2 rounded-lg border resize-none"
                  style={{
                    borderColor: COLORS.border,
                    backgroundColor: COLORS.background,
                    color: COLORS.foreground,
                  }}
                  placeholder="Any additional requirements or specifications..."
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
                Submit Quote Request
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
