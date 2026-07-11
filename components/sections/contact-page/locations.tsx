'use client'

import { COLORS } from '@/lib/constants'

const LOCATIONS = [
  {
    title: 'Addis Ababa Headquarters',
    address: 'Addis Ababa, Ethiopia',
    phone: '+251911233225',
    email: 'abrhaleyydeg@gmail.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM ET',
  },
  {
    title: 'Export Logistics Center',
    address: 'Dire Dawa, Ethiopia',
    phone: '+251 25 111 1111',
    email: 'logistics@abrahaley.com',
    hours: 'Mon - Sat: 8:00 AM - 7:00 PM ET',
  },
  {
    title: 'Middle East Office',
    address: 'Dubai, UAE',
    phone: '+971 4 111 1111',
    email: 'mea@abrahaley.com',
    hours: 'Sun - Thu: 8:00 AM - 6:00 PM GST',
  },
]

export default function LocationsSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: COLORS.foreground }}
          >
            Our Offices
          </h2>
          <p
            className="text-lg"
            style={{ color: COLORS.mutedForeground }}
          >
            Located across the globe to better serve you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LOCATIONS.map((location, index) => (
            <div
              key={index}
              className="p-8 rounded-lg"
              style={{
                backgroundColor: COLORS.background,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: COLORS.foreground }}
              >
                {location.title}
              </h3>
              <div className="space-y-3">
                <p style={{ color: COLORS.mutedForeground }}>
                  <span className="font-semibold" style={{ color: COLORS.foreground }}>Address:</span><br />
                  {location.address}
                </p>
                <p style={{ color: COLORS.mutedForeground }}>
                  <span className="font-semibold" style={{ color: COLORS.foreground }}>Phone:</span><br />
                  <a href={`tel:${location.phone}`} style={{ color: COLORS.primary }}>
                    {location.phone}
                  </a>
                </p>
                <p style={{ color: COLORS.mutedForeground }}>
                  <span className="font-semibold" style={{ color: COLORS.foreground }}>Email:</span><br />
                  <a href={`mailto:${location.email}`} style={{ color: COLORS.primary }}>
                    {location.email}
                  </a>
                </p>
                <p style={{ color: COLORS.mutedForeground }}>
                  <span className="font-semibold" style={{ color: COLORS.foreground }}>Hours:</span><br />
                  {location.hours}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
