'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export default function SplashScreen() {
  const [visible, setVisible] = useState(true)
  const [isHiding, setIsHiding] = useState(false)
  const hideTimer = useRef<number | null>(null)
  const unmountTimer = useRef<number | null>(null)

  useEffect(() => {
    // Show briefly, then animate out before unmounting
    hideTimer.current = window.setTimeout(() => {
      setIsHiding(true)
      unmountTimer.current = window.setTimeout(() => setVisible(false), 600)
    }, 1400)

    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current)
      if (unmountTimer.current) window.clearTimeout(unmountTimer.current)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1B5E20] px-6 text-white transition-opacity duration-700 ${isHiding ? 'animate-fade-out-down' : 'animate-scale-in'}`}>
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div className="relative h-20 w-20 md:h-24 md:w-24">
          <Image
            src="/logo.png"
            alt="Abrahaley Agriculture"
            fill
            className="object-contain"
          />
        </div>
        <div>
          <p className="text-3xl font-bold tracking-tight">Abrahaley</p>
          <p className="mt-2 text-sm uppercase tracking-[0.35em] text-amber-200/95">
            Agricultural export excellence
          </p>
        </div>
        <p className="max-w-md text-sm leading-6 text-amber-100/90">
          Premium Ethiopian crops, sustainable sourcing, and trusted global delivery.
        </p>
      </div>
      <div className="mt-10 h-1.5 w-24 rounded-full bg-amber-200/80 animate-pulse-slow" />
    </div>
  )
}
