import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ContactFormSection from '@/components/sections/contact-page/form'
import LocationsSection from '@/components/sections/contact-page/locations'

export const metadata = {
  title: 'Contact Abrahaley Agriculture - Get in Touch',
  description: 'Contact us for inquiries about products, partnerships, or careers. We have offices in Ethiopia, UAE, and serve customers worldwide.',
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactFormSection />
        <LocationsSection />
      </main>
      <Footer />
    </>
  )
}
