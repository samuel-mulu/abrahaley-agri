'use client'

export default function MissionVisionSection() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div
          className="p-8 rounded-lg shadow-lg"
          style={{ backgroundColor: '#F5EBE0', animationName: 'fadeInUp', animationDuration: '0.6s', animationFillMode: 'forwards' }}
        >
          <h3 className="text-3xl font-bold mb-4" style={{ color: '#1B5E20' }}>
            Our Mission
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            To sustainably source and export premium Ethiopian agricultural products while empowering farming communities, creating economic opportunities, and contributing to global food security. We believe in fair partnerships, environmental stewardship, and transparency in every transaction.
          </p>
        </div>
        <div
          className="p-8 rounded-lg shadow-lg"
          style={{ backgroundColor: '#FFF8E7', animationName: 'fadeInUp', animationDuration: '0.6s', animationDelay: '0.15s', animationFillMode: 'forwards' }}
        >
          <h3 className="text-3xl font-bold mb-4" style={{ color: '#1B5E20' }}>
            Our Vision
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            To be the most trusted and respected agricultural exporter from Ethiopia, known for exceptional quality, sustainable practices, and positive impact on farming communities and global markets. We envision a future where Ethiopian agriculture thrives as a beacon of excellence worldwide.
          </p>
        </div>
      </div>
    </section>
  )
}
