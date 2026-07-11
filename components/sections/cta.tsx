import { COLORS } from '@/lib/constants'

export default function CTASection() {
  return (
    <section style={{ backgroundColor: COLORS.primary }} className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Partner With Abrahaley?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join our network of trusted global partners and experience premium agricultural excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-lg hover:scale-105"
            style={{ backgroundColor: COLORS.secondary, color: COLORS.foreground }}
          >
            Request a Quote
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold border-2 transition-all hover:shadow-lg"
            style={{ borderColor: COLORS.card }}
          >
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  )
}
