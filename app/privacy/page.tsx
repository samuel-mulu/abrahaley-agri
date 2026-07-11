import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { COLORS } from '@/lib/constants'

export const metadata = {
  title: 'Privacy Policy - Abrahaley Agriculture',
  description: 'Abrahaley Agriculture privacy policy outlining how we collect and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8" style={{ color: COLORS.foreground }}>
              Privacy Policy
            </h1>
            <div className="prose max-w-none" style={{ color: COLORS.foreground }}>
              <p style={{ color: COLORS.mutedForeground }}>Last updated: March 2024</p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                1. Introduction
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                Abrahaley Agriculture (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the www.abrahaley.com website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                2. Information Collection and Use
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                We collect several different types of information for various purposes to provide and improve our service to you.
              </p>
              <ul className="list-disc list-inside space-y-2" style={{ color: COLORS.mutedForeground }}>
                <li>Personal Data: Name, email address, phone number, address</li>
                <li>Usage Data: Browser type, pages visited, time spent on pages</li>
                <li>Cookies and tracking technologies for site analytics</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                3. Use of Data
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                Abrahaley Agriculture uses the collected data for various purposes:
              </p>
              <ul className="list-disc list-inside space-y-2" style={{ color: COLORS.mutedForeground }}>
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>To allow you to participate in interactive features</li>
                <li>To provide customer support and respond to inquiries</li>
                <li>To monitor the usage of our service</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                4. Security of Data
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                The security of your data is important to us but remember that no method of transmission over the Internet is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                5. Contact Us
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                If you have any questions about this Privacy Policy, please contact us at privacy@abrahaley.com
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
