'use client'

export default function ImpactSection() {
  const stats = [
    { number: '2,500+', label: 'Farmers Supported' },
    { number: '15,000+', label: 'Hectares Cultivated' },
    { number: '50+', label: 'Global Partners' },
    { number: '12,000+', label: 'Tons Exported Annually' },
    { number: '98%', label: 'Customer Satisfaction' },
    { number: '80%', label: 'Organic Products' },
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-r from-green-50 to-green-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
          Our Impact By the Numbers
        </h2>
        <p className="text-center text-gray-700 mb-16 text-lg max-w-2xl mx-auto">
          Building meaningful change across Ethiopia and beyond
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-lg"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                animation: 'scaleIn 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div
                className="text-5xl font-bold mb-2"
                style={{ color: '#D4A017' }}
              >
                {stat.number}
              </div>
              <p className="text-gray-700 text-lg font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
