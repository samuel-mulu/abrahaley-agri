'use client'

import { COLORS } from '@/lib/constants'

const ARTICLES = [
  {
    title: 'Abrahaley Launches Sustainability Initiative in Partner Farms',
    date: 'March 15, 2024',
    category: 'Sustainability',
    excerpt: 'New environmental program aims to reduce carbon footprint by 30% while improving crop yields through regenerative practices.',
    readTime: '5 min read',
  },
  {
    title: 'Record Export Growth Expands Global Reach',
    date: 'March 1, 2024',
    category: 'Business',
    excerpt: 'Abrahaley achieves 45% increase in international shipments, strengthening presence in new markets across Asia and Europe.',
    readTime: '4 min read',
  },
  {
    title: 'New Processing Facility Opens in Dire Dawa',
    date: 'February 20, 2024',
    category: 'Operations',
    excerpt: 'State-of-the-art facility enhances quality control and processing capacity, creating 200+ local jobs.',
    readTime: '6 min read',
  },
  {
    title: 'Partnership with Global Sustainability Organization',
    date: 'February 5, 2024',
    category: 'Partnerships',
    excerpt: 'Strategic alliance aims to certify additional farming practices and achieve industry-leading sustainability standards.',
    readTime: '4 min read',
  },
  {
    title: 'Abrahaley Coffee Wins International Quality Award',
    date: 'January 18, 2024',
    category: 'Awards',
    excerpt: 'Premium Ethiopian arabica recognized for exceptional quality and sustainable farming practices at global competition.',
    readTime: '5 min read',
  },
  {
    title: 'Farmer Training Program Reaches 5000 Participants',
    date: 'January 3, 2024',
    category: 'Impact',
    excerpt: 'Community development initiative empowers farmers with modern techniques and business skills for sustainable growth.',
    readTime: '6 min read',
  },
]

export default function ArticlesSection() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: COLORS.card }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article, index) => (
            <article
              key={index}
              className="rounded-lg overflow-hidden border transition-all hover-lift cursor-pointer"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: COLORS.muted,
                      color: COLORS.primary,
                    }}
                  >
                    {article.category}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: COLORS.mutedForeground }}
                  >
                    {article.date}
                  </span>
                </div>
                <h3
                  className="text-xl font-bold mb-3 line-clamp-2"
                  style={{ color: COLORS.foreground }}
                >
                  {article.title}
                </h3>
                <p
                  className="mb-4 line-clamp-3"
                  style={{ color: COLORS.mutedForeground }}
                >
                  {article.excerpt}
                </p>
                <span
                  className="text-sm font-semibold"
                  style={{ color: COLORS.primary }}
                >
                  {article.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
