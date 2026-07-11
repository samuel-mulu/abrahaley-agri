'use client'

export default function QualitySection() {
  const standards = [
    { label: 'Testing Procedures', items: ['Moisture content analysis', 'Contamination screening', 'Pest & disease detection', 'Nutritional profiling'] },
    { label: 'Certifications', items: ['Organic certification', 'Fair Trade certified', 'ISO 9001:2015', 'FSSC 22000 compliant'] },
    { label: 'Traceability', items: ['Farm-to-shipment tracking', 'Batch documentation', 'Quality records', 'Third-party audits'] },
    { label: 'Handling', items: ['Climate-controlled storage', 'Hygienic processing', 'Specialized packaging', 'Temperature monitoring'] },
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
          Our Quality Commitment
        </h2>
        <p className="text-center text-gray-700 mb-16 text-lg max-w-3xl mx-auto">
          Rigorous standards and processes ensure every product exceeds buyer expectations
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {standards.map((standard, index) => (
            <div
              key={index}
              className="p-6 rounded-lg"
              style={{
                backgroundColor: '#F5EBE0',
                boxShadow: '0 4px 12px rgba(27, 94, 32, 0.1)',
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1B5E20' }}>
                {standard.label}
              </h3>
              <ul className="space-y-2">
                {standard.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-gray-700 flex items-start gap-2">
                    <span style={{ color: '#D4A017' }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
