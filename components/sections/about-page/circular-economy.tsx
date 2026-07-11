'use client'

import Image from 'next/image'

export default function CircularEconomySection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent to-green-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
          Our Circular Economy Model
        </h2>
        <p className="text-center text-gray-700 mb-16 text-lg max-w-2xl mx-auto">
          Integrating every stage of the agricultural cycle for maximum impact and sustainability
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className="relative h-80"
            style={{
              animation: 'slideInLeft 0.6s ease-out forwards',
            }}
          >
            <Image
              src="/circular-economy.png"
              alt="Circular economy diagram"
              fill
              className="object-contain"
            />
          </div>
          <div
            style={{
              animation: 'slideInRight 0.6s ease-out forwards',
            }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                  Farm Planning & Support
                </h3>
                <p className="text-gray-700">We work with farmers from the planning stage, providing training and resources for optimal crop selection and sustainable practices.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                  Cultivation & Monitoring
                </h3>
                <p className="text-gray-700">Regular monitoring ensures crops meet quality standards while maintaining environmental stewardship and soil health.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                  Harvest & Processing
                </h3>
                <p className="text-gray-700">Our facilities ensure proper handling, processing, and packaging to maintain quality from farm to shipment.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                  Market Distribution
                </h3>
                <p className="text-gray-700">Global distribution networks deliver products to partners worldwide while maximizing farmer income through fair pricing.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                  Feedback & Reinvestment
                </h3>
                <p className="text-gray-700">Market insights are returned to farmers to inform next season's planning, creating a continuous cycle of improvement.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
