import { TestimonialCard } from '../cards'
import { COLORS } from '@/lib/constants'

const TESTIMONIALS = [
  {
    quote:
      'Abrahaley provides the most consistent quality and reliability. Their coffee has become our bestseller.',
    author: 'Sarah Anderson',
    title: 'Procurement Director, Global Foods Inc',
    image: '/testimonials/sarah.png',
  },
  {
    quote:
      'Working with Abrahaley has transformed our supply chain. Their commitment to sustainability aligns perfectly with our values.',
    author: 'Ahmed Hassan',
    title: 'CEO, Middle East Trading Co',
    image: '/testimonials/ahmed.png',
  },
  {
    quote:
      'The professionalism and attention to detail are exceptional. Abrahaley is a trusted partner we rely on completely.',
    author: 'Maria Santos',
    title: 'Operations Manager, European Imports Ltd',
    image: '/testimonials/maria.png',
  },
  {
    quote:
      'Best prices, best quality, best service. What more could you ask for? Highly recommended!',
    author: 'David Chen',
    title: 'Buyer, Asian Distribution Network',
    image: '/testimonials/david.png',
  },
]

export default function TestimonialsSection() {
  return (
    <section style={{ backgroundColor: COLORS.background }} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: COLORS.primary }}
          >
            What Our Partners Say
          </h2>
          <p className="text-lg" style={{ color: COLORS.muted }}>
            Trusted by leading companies around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              style={{
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <TestimonialCard
                quote={testimonial.quote}
                author={testimonial.author}
                title={testimonial.title}
                image={testimonial.image}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
