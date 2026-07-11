'use client'

export default function EthiopiaSection() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
        Supporting Ethiopian Agriculture & Economy
      </h2>
      <p className="text-center text-gray-700 mb-16 text-lg max-w-2xl mx-auto">
        Contributing to national development while creating lasting prosperity for Ethiopian farmers
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div
          className="p-8 rounded-lg"
          style={{
            backgroundColor: '#F5EBE0',
            animation: 'fadeInUp 0.6s ease-out forwards',
          }}
        >
          <h3 className="text-2xl font-bold mb-4" style={{ color: '#1B5E20' }}>
            Economic Impact
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Direct income to thousands of smallholder farmers annually</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Employment creation in collection, processing, and logistics</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Foreign exchange generation through premium exports</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Support for regional economic development</span>
            </li>
          </ul>
        </div>
        <div
          className="p-8 rounded-lg"
          style={{
            backgroundColor: '#FFF8E7',
            animation: 'fadeInUp 0.6s ease-out forwards',
            animationDelay: '0.15s',
          }}
        >
          <h3 className="text-2xl font-bold mb-4" style={{ color: '#1B5E20' }}>
            Environmental Stewardship
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Promoting organic and regenerative farming practices</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Soil health preservation and carbon sequestration</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Reducing agrochemical use and environmental damage</span>
            </li>
            <li className="flex items-center gap-2">
              <span style={{ color: '#1B5E20' }}>•</span>
              <span>Building climate resilience in farming communities</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
