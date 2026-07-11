'use client'

import { useEffect, useRef, useState } from 'react'
import { StatCard } from '../cards'
import { COLORS } from '@/lib/constants'

const STATS = [
  { number: 15, label: 'Years of Experience', unit: '+' },
  { number: 50, label: 'Export Partners', unit: '+' },
  { number: 10000, label: 'Tons Exported Annually', unit: '+' },
  { number: 95, label: 'Customer Satisfaction', unit: '%' },
]

function CounterAnimation({ end }: { end: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted.current) {
        hasStarted.current = true
        const duration = 2000
        const steps = 60
        const stepValue = end / steps
        let current = 0

        const timer = setInterval(() => {
          current += stepValue
          if (current >= end) {
            setCount(end)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, duration / steps)

        return () => clearInterval(timer)
      }
    })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])

  return <div ref={ref}>{count}</div>
}

export default function StatisticsSection() {
  return (
    <section style={{ backgroundColor: COLORS.background }} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: COLORS.primary }}
          >
            By the Numbers
          </h2>
          <p className="text-lg" style={{ color: COLORS.muted }}>
            Our impact on global agriculture and local communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold mb-2" style={{ color: COLORS.secondary }}>
                <CounterAnimation end={stat.number} />
                <span className="text-2xl">{stat.unit}</span>
              </div>
              <p className="text-sm font-medium" style={{ color: COLORS.foreground }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
