import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import FAQsSection from '@/components/sections/faq-page/faqs'

export const metadata = {
  title: 'FAQ - Abrahaley Agriculture',
  description: 'Frequently asked questions about Abrahaley products, ordering, shipping, sustainability, and careers.',
}

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main>
        <FAQsSection />
      </main>
      <Footer />
    </>
  )
}
