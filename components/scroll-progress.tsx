'use client'

import { useState, useEffect } from 'react'
import { COLORS } from '@/lib/constants'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const scrollPercent = windowHeight > 0 ? (scrolled / windowHeight) * 100 : 0
      setProgress(scrollPercent)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 h-1 z-40 transition-all"
      style={{
        width: `${progress}%`,
        backgroundColor: COLORS.primary,
      }}
    />
  )
}
