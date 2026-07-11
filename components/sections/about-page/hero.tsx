'use client'

import Image from 'next/image'

export default function AboutHeroSection() {
  return (
    <section className="relative h-96 md:h-screen w-full flex items-center justify-center overflow-hidden">
      <Image
        src="/about-hero.png"
        alt="Abrahaley Agriculture sunrise over Ethiopian highlands"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center text-white px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Our Story</h1>
        <p className="text-lg md:text-xl font-light max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Building sustainable prosperity by connecting Ethiopian farmers directly with global markets
        </p>
      </div>
    </section>
  )
}
