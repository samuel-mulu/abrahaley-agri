'use client'

import Image from 'next/image'

export default function GallerySection() {
  const galleryImages = [
    { src: '/gallery/farm1.png', alt: 'Ethiopian farmland landscape' },
    { src: '/gallery/harvest.png', alt: 'Farmers harvesting crops' },
    { src: '/gallery/processing.png', alt: 'Product processing facility' },
    { src: '/gallery/quality.png', alt: 'Quality control inspection' },
    { src: '/gallery/community.png', alt: 'Community gathering' },
    { src: '/gallery/export.png', alt: 'Export packaging and shipping' },
    { src: '/gallery/team.png', alt: 'Abrahaley team members' },
    { src: '/gallery/celebration.png', alt: 'Community celebration' },
    { src: '/gallery/innovation.png', alt: 'Innovation and technology' },
    { src: '/gallery/sustainability.png', alt: 'Sustainable farming practices' },
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent to-green-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#1B5E20' }}>
          Photo Gallery
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative h-48 rounded-lg overflow-hidden shadow-md hover-lift hover:shadow-lg"
              style={{
                animation: 'fadeIn 0.6s ease-out forwards',
                animationDelay: `${index * 0.05}s`,
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
