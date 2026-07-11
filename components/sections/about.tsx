import Image from 'next/image'
import { FeatureCard } from '../cards'
import { Leaf, ShieldCheck, Handshake, Rocket } from 'lucide-react'
import { COLORS } from '@/lib/constants'

const FEATURES = [
  {
    icon: <Leaf className="h-10 w-10 text-emerald-600" />,
    title: 'Sustainable Farming',
    description: 'We partner with local farmers using eco-friendly practices that protect the environment.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-amber-600" />,
    title: 'Quality Assured',
    description: 'Every batch meets international standards and certifications for safety and quality.',
  },
  {
    icon: <Handshake className="h-10 w-10 text-slate-700" />,
    title: 'Fair Trade',
    description: 'We ensure farmers receive fair compensation and support long-term partnerships.',
  },
  {
    icon: <Rocket className="h-10 w-10 text-sky-600" />,
    title: 'Innovation Driven',
    description: 'Modern processing and packaging techniques maintain product freshness and quality.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" style={{ backgroundColor: COLORS.background }} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ color: COLORS.primary }}
            >
              About Abrahaley
            </h2>
            <p className="text-lg mb-4" style={{ color: COLORS.foreground }}>
              Founded in 2009, Abrahaley Agriculture has been connecting Ethiopian farmers
              with global markets through premium, sustainably produced agricultural products.
            </p>
            <p className="text-lg mb-4" style={{ color: COLORS.foreground }}>
              We believe in the power of fair trade and sustainable farming practices to create
              positive impact in communities while delivering the highest quality products to our partners.
            </p>
            <p className="text-lg" style={{ color: COLORS.foreground }}>
              Our commitment to excellence, transparency, and sustainability sets us apart in
              the global agricultural industry.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/about-image.png"
              alt="Abrahaley farms"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2
            className="text-4xl font-bold mb-12 text-center"
            style={{ color: COLORS.primary }}
          >
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                style={{
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
