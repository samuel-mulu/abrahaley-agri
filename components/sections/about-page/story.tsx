'use client'

export default function StorySection() {
  const milestones = [
    {
      year: '2013',
      title: 'Founded',
      description: 'Abrahaley Agriculture founded with a vision to connect Ethiopian farmers with global markets',
    },
    {
      year: '2015',
      title: 'First Export',
      description: 'Successfully exported first batch of premium coffee to European markets',
    },
    {
      year: '2017',
      title: 'Expansion',
      description: 'Expanded product portfolio to include pulses, spices, and grains',
    },
    {
      year: '2019',
      title: 'Certifications',
      description: 'Achieved organic, fair trade, and specialty grade certifications',
    },
    {
      year: '2021',
      title: 'Growth',
      description: 'Reached 50+ international partners across Africa, Asia, Europe, and Americas',
    },
    {
      year: '2024',
      title: 'Industry Leaders',
      description: 'Recognized as a leading sustainable agriculture exporter in East Africa',
    },
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-transparent to-green-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#1B5E20' }}>
          Our Journey
        </h2>
        <div className="space-y-12">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="flex gap-8 items-start"
              style={{
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="flex-shrink-0 w-24 text-center">
                <div
                  className="text-3xl font-bold"
                  style={{ color: '#D4A017' }}
                >
                  {milestone.year}
                </div>
              </div>
              <div className="flex-grow pb-8 border-b border-gray-200">
                <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                <p className="text-gray-600 text-lg">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
