'use client'

import Image from 'next/image'

export default function WhoWeAreSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div
          style={{
            animation: 'slideInLeft 0.6s ease-out forwards',
          }}
        >
          <h2 className="text-4xl font-bold mb-6" style={{ color: '#1B5E20' }}>
            Who We Are
          </h2>
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            Abrahaley Agriculture is a leading agricultural exporter dedicated to bringing the finest premium crops from Ethiopia to markets worldwide. Founded on principles of sustainability, quality, and community empowerment, we have become a trusted partner for businesses seeking authentic, responsibly-sourced African agricultural products.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            With over a decade of experience, we maintain direct relationships with smallholder farmers across diverse regions of Ethiopia, ensuring every product meets our rigorous quality standards while supporting livelihoods and sustainable farming practices.
          </p>
        </div>
        <div
          className="relative h-96 rounded-lg overflow-hidden shadow-lg"
          style={{
            animation: 'slideInRight 0.6s ease-out forwards',
          }}
        >
          <Image
            src="/about-people.png"
            alt="Abrahaley team and farmers"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
