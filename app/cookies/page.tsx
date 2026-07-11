import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { COLORS } from '@/lib/constants'

export const metadata = {
  title: 'Cookie Policy - Abrahaley Agriculture',
  description: 'Cookie policy for Abrahaley Agriculture website. Learn about how we use cookies and your choices.',
}

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8" style={{ color: COLORS.foreground }}>
              Cookie Policy
            </h1>
            <div className="prose max-w-none" style={{ color: COLORS.foreground }}>
              <p style={{ color: COLORS.mutedForeground }}>Last updated: March 2024</p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                1. What Are Cookies?
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                Cookies are small files stored on your computer or mobile device when you visit our website. They help us remember your preferences and understand how you use our site.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                2. How We Use Cookies
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                We use cookies for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2" style={{ color: COLORS.mutedForeground }}>
                <li><strong>Essential Cookies:</strong> Necessary for website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                <li><strong>Marketing Cookies:</strong> Track your interests for personalized content</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                3. Third-Party Cookies
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                Some cookies are placed by third-party services such as analytics providers and advertising networks. We do not control these cookies and recommend reviewing their privacy policies.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                4. Your Cookie Choices
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                You can control cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. However, some website features may not work properly if cookies are disabled.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                5. Contact Us
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                If you have questions about our cookie policy, please contact us at privacy@abrahaley.com
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
