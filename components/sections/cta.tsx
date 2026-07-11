import Link from 'next/link'
import { LinkButton } from '../ui/button'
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
          <LinkButton href="/quote" className="px-8 py-3" style={{ backgroundColor: COLORS.secondary, color: COLORS.foreground }} aria-label="Request a Quote">
            Request a Quote
          </LinkButton>
          <LinkButton href="/contact" className="px-8 py-3" style={{ borderColor: COLORS.card, color: COLORS.card }} aria-label="Schedule a Call">
            Schedule a Call
          </LinkButton>
        </div>
      </div>
    </section>
  )
}
