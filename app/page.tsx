import { Metadata } from 'next'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/sections/hero'
import StatisticsSection from '@/components/sections/statistics'
import AboutSection from '@/components/sections/about'
import ProductsSection from '@/components/sections/products'
import TestimonialsSection from '@/components/sections/testimonials'
import FAQSection from '@/components/sections/faq'
import CTASection from '@/components/sections/cta'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Abrahaley Agriculture - Premium Ethiopian Crops Export',
  description: 'Sustainably sourced premium agricultural crops from Ethiopia. Coffee, pulses, spices, and grains for global buyers. Fair trade certified.',
  keywords: 'Ethiopian crops, agricultural export, coffee, lentils, fair trade, sustainable farming',
  openGraph: {
    title: 'Abrahaley Agriculture - Premium Ethiopian Crops Export',
    description: 'Quality agricultural products directly from Ethiopian highlands',
    type: 'website',
    url: 'https://abrahaley.com',
    siteName: 'Abrahaley Agriculture',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abrahaley Agriculture',
    description: 'Premium Ethiopian agricultural crops',
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Abrahaley Agriculture',
            url: 'https://abrahaley.com',
            description: 'Premium Ethiopian agricultural crops exporter',
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'Customer Support',
              email: 'abrhaleyydeg@gmail.com',
              telephone: '+251911233225',
            },
            areaServed: ['ET', 'AE', 'GB', 'US', 'EU'],
            knowsAbout: ['Coffee', 'Lentils', 'Spices', 'Grains'],
          }),
        }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <StatisticsSection />
        <AboutSection />
        <ProductsSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
