'use client'

export default function PeopleSection() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
        Our Team & Community
      </h2>
      <p className="text-center text-gray-700 mb-16 text-lg max-w-3xl mx-auto">
        Abrahaley Agriculture is built on talented, passionate individuals committed to excellence and positive impact
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div
          style={{
            animation: 'fadeInUp 0.6s ease-out forwards',
          }}
        >
          <h3 className="text-3xl font-bold mb-6" style={{ color: '#1B5E20' }}>
            Dedicated to Excellence
          </h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li className="flex items-start gap-3">
              <span style={{ color: '#1B5E20' }} className="font-bold text-xl">✓</span>
              <span>Expert agricultural specialists with deep market knowledge</span>
            </li>
            <li className="flex items-start gap-3">
              <span style={{ color: '#1B5E20' }} className="font-bold text-xl">✓</span>
              <span>Quality assurance professionals ensuring standards compliance</span>
            </li>
            <li className="flex items-start gap-3">
              <span style={{ color: '#1B5E20' }} className="font-bold text-xl">✓</span>
              <span>Supply chain experts optimizing efficiency and sustainability</span>
            </li>
            <li className="flex items-start gap-3">
              <span style={{ color: '#1B5E20' }} className="font-bold text-xl">✓</span>
              <span>Community development officers supporting farmer partnerships</span>
            </li>
            <li className="flex items-start gap-3">
              <span style={{ color: '#1B5E20' }} className="font-bold text-xl">✓</span>
              <span>International team speaking 15+ languages for seamless communication</span>
            </li>
          </ul>
        </div>
        <div
          className="bg-gradient-to-br from-green-100 to-green-50 p-8 rounded-lg"
          style={{
            animation: 'slideInRight 0.6s ease-out forwards',
          }}
        >
          <p className="text-lg text-gray-700 mb-4 leading-relaxed italic">
            "Our team members are not just employees—they're ambassadors for sustainable agriculture and community empowerment. Each person brings unique expertise and genuine passion for making a positive difference."
          </p>
          <p style={{ color: '#1B5E20' }} className="font-bold">
            — Abrahaley Leadership
          </p>
        </div>
      </div>
    </section>
  )
}
