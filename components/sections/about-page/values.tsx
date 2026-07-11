'use client'

export default function ValuesSection() {
  const values = [
    { icon: '🌱', title: 'Sustainability', description: 'Environmental stewardship and regenerative farming practices' },
    { icon: '⚖️', title: 'Fairness', description: 'Fair prices and equitable partnerships with all stakeholders' },
    { icon: '🎯', title: 'Excellence', description: 'Unwavering commitment to quality in everything we do' },
    { icon: '🤝', title: 'Integrity', description: 'Transparent, honest relationships built on trust' },
    { icon: '🌍', title: 'Impact', description: 'Positive contribution to communities and the environment' },
    { icon: '📈', title: 'Growth', description: 'Supporting farmer prosperity and economic development' },
    { icon: '🔍', title: 'Traceability', description: 'Complete transparency from farm to table' },
    { icon: '💚', title: 'Community', description: 'Investing in people and local development' },
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
          Our Core Values
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg max-w-2xl mx-auto">
          These principles guide every decision we make and every partnership we build
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover-lift"
              style={{
                backgroundColor: '#F5EBE0',
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.08}s`,
              }}
            >
              <div className="text-5xl mb-3">{value.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#1B5E20' }}>
                {value.title}
              </h3>
              <p className="text-gray-700">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
