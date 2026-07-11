'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { COLORS } from '@/lib/constants'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/#products' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b" style={{ borderColor: COLORS.border }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="relative h-14 w-14 md:h-16 md:w-16">
              <Image
                src="/logo.png"
                alt="Abrahaley Agriculture"
                fill
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: COLORS.foreground }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/quote"
              className="px-6 py-2 rounded-lg font-medium text-white transition-opacity hover:opacity-90 inline-block"
              style={{ backgroundColor: COLORS.primary }}
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} style={{ color: COLORS.foreground }} />
            ) : (
              <Menu size={24} style={{ color: COLORS.foreground }} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t" style={{ borderColor: COLORS.border }}>
            <div className="flex flex-col space-y-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium hover:opacity-70 transition-colors"
                  style={{ color: COLORS.foreground }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/quote"
                className="w-full mt-2 px-4 py-2 rounded-lg font-medium text-white transition-opacity hover:opacity-90 block text-center"
                style={{ backgroundColor: COLORS.primary }}
                onClick={() => setIsOpen(false)}
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
