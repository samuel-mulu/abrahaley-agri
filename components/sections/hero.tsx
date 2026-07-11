'use client'

import Image from 'next/image'
import { COLORS } from '@/lib/constants'
import { useState, useEffect } from 'react'

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <Image
          src="/hero-bg.png"
          alt="Ethiopian farm"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 opacity-40" style={{ backgroundColor: COLORS.foreground }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
        <h1
          className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
        >
          Premium Ethiopian Agricultural Excellence
        </h1>
        <p className="text-xl md:text-2xl text-white mb-8 opacity-95">
          Sustainably sourced crops connecting Ethiopian farmers to global markets
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-8 py-3 rounded-lg font-semibold text-white transition-all hover:shadow-lg hover:scale-105"
            style={{ backgroundColor: COLORS.primary }}
          >
            Explore Products
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold border-2 transition-all hover:shadow-lg"
            style={{ borderColor: COLORS.card, color: COLORS.card }}
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <p className="text-white text-sm">Scroll to explore</p>
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
