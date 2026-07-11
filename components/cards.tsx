'use client'

import Image from 'next/image'
import { COLORS } from '@/lib/constants'
import { ReactNode } from 'react'

// Product Card
export function ProductCard({
  name,
  image,
  description,
  certifications,
  index,
}: {
  name: string
  image: string
  description: string
  certifications: string[]
  index?: number
}) {
  return (
    <div
      className="rounded-lg overflow-hidden shadow-md hover:shadow-lg hover-lift"
      style={{
        backgroundColor: COLORS.card,
        animation: index !== undefined ? `fadeInUp 0.6s ease-out forwards` : 'none',
        animationDelay: index !== undefined ? `${index * 0.1}s` : '0s',
      }}
    >
      <div className="relative w-full h-48 overflow-hidden bg-gray-200">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.primary }}>
          {name}
        </h3>
        <p className="text-sm mb-4" style={{ color: COLORS.foreground }}>
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <span
              key={cert}
              className="text-xs px-3 py-1 rounded-full"
              style={{ backgroundColor: COLORS.muted, color: COLORS.foreground }}
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Feature Card
export function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-3xl border border-[#E0D5CA] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-2 text-4xl">{icon}</div>
      <h3 className="text-lg font-bold" style={{ color: COLORS.primary }}>
        {title}
      </h3>
      <p className="text-sm" style={{ color: COLORS.foreground }}>
        {description}
      </p>
    </div>
  )
}

// Stat Card
export function StatCard({
  number,
  label,
  unit,
}: {
  number: number
  label: string
  unit: string
}) {
  return (
    <div className="text-center p-6">
      <div className="text-4xl font-bold mb-2" style={{ color: COLORS.secondary }}>
        {number}
        <span className="text-2xl">{unit}</span>
      </div>
      <p className="text-sm font-medium" style={{ color: COLORS.foreground }}>
        {label}
      </p>
    </div>
  )
}

// Testimonial Card
export function TestimonialCard({
  quote,
  author,
  title,
  image,
}: {
  quote: string
  author: string
  title: string
  image: string
}) {
  return (
    <div
      className="p-6 rounded-lg"
      style={{ backgroundColor: COLORS.card }}
    >
      <div className="flex items-start mb-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-lg" style={{ color: COLORS.secondary }}>
            ★
          </span>
        ))}
      </div>
      <p className="text-sm mb-6 italic" style={{ color: COLORS.foreground }}>
        "{quote}"
      </p>
      <div className="flex items-center">
        <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
          <Image
            src={image}
            alt={author}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-semibold" style={{ color: COLORS.foreground }}>
            {author}
          </p>
          <p className="text-xs" style={{ color: COLORS.muted }}>
            {title}
          </p>
        </div>
      </div>
    </div>
  )
}

// FAQ Card
export function FAQCard({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      className="border-b cursor-pointer py-4 transition-colors hover:opacity-80"
      style={{ borderColor: COLORS.border }}
      onClick={onToggle}
    >
      <button className="flex justify-between items-center w-full text-left">
        <h4 className="font-semibold" style={{ color: COLORS.foreground }}>
          {question}
        </h4>
        <span className="text-2xl" style={{ color: COLORS.primary }}>
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <p className="mt-3 text-base" style={{ color: COLORS.foreground }}>
          {answer}
        </p>
      )}
    </div>
  )
}

// Gallery Card
export function GalleryCard({
  image,
  title,
}: {
  image: string
  title: string
}) {
  return (
    <div className="relative overflow-hidden rounded-lg h-64 group cursor-pointer">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
      <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white font-semibold">{title}</p>
      </div>
    </div>
  )
}

// Timeline Item
export function TimelineItem({
  year,
  title,
  description,
  isLeft,
}: {
  year: string
  title: string
  description: string
  isLeft: boolean
}) {
  return (
    <div className={`flex mb-8 ${isLeft ? 'justify-start' : 'justify-end'}`}>
      <div className={`w-full md:w-5/12 ${isLeft ? '' : 'text-right'}`}>
        <div className="p-4 bg-white rounded-lg shadow-sm" style={{ borderLeft: `4px solid ${COLORS.secondary}` }}>
          <p className="font-bold" style={{ color: COLORS.secondary }}>
            {year}
          </p>
          <h4 className="font-semibold mt-2" style={{ color: COLORS.foreground }}>
            {title}
          </h4>
          <p className="text-sm mt-2" style={{ color: COLORS.muted }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
