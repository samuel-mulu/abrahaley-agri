'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { COLORS } from '@/lib/constants'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookie-consent')
    if (!cookieConsent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 border-t animate-fade-in"
      style={{
        backgroundColor: COLORS.card,
        borderColor: COLORS.border,
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm md:text-base" style={{ color: COLORS.foreground }}>
            We use cookies to enhance your browsing experience and analyze site traffic.{' '}
            <Link href="/cookies" className="underline hover:opacity-80" style={{ color: COLORS.primary }}>
              Learn more
            </Link>
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={handleReject}
            className="px-4 py-2 rounded-lg border font-semibold text-sm transition-colors"
            style={{
              borderColor: COLORS.border,
              color: COLORS.foreground,
            }}
          >
            Reject
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.primaryForeground,
            }}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
