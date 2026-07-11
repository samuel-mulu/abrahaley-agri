'use client'

export default function CommunitySection() {
  const initiatives = [
    {
      title: 'Farmer Education',
      description: 'Training programs in sustainable farming, crop rotation, and climate resilience',
    },
    {
      title: 'Infrastructure Investment',
      description: 'Building storage facilities, processing centers, and market access infrastructure',
    },
    {
      title: 'Fair Pricing Guarantee',
      description: 'Guaranteed minimum prices that exceed market rates, protecting farmer income',
    },
    {
      title: 'Women Empowerment',
      description: 'Special programs supporting women farmers and agricultural entrepreneurs',
    },
    {
      title: 'Health & Safety',
      description: 'Providing healthcare access and workplace safety training for farming communities',
    },
    {
      title: 'Youth Programs',
      description: 'Mentorship and skill development for young farmers to keep agriculture vibrant',
    },
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#1B5E20' }}>
          Community Development
        </h2>
        <p className="text-center text-gray-700 mb-16 text-lg max-w-2xl mx-auto">
          Our commitment extends beyond agriculture to improve lives and build prosperous communities
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => (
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
              <h3 className="text-xl font-bold mb-3" style={{ color: '#1B5E20' }}>
                {initiative.title}
              </h3>
              <p className="text-gray-700">{initiative.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
