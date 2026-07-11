import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { COLORS } from '@/lib/constants'

export const metadata = {
  title: 'Terms of Service - Abrahaley Agriculture',
  description: 'Terms of service for using Abrahaley Agriculture website and services.',
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4" style={{ backgroundColor: COLORS.background }}>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8" style={{ color: COLORS.foreground }}>
              Terms of Service
            </h1>
            <div className="prose max-w-none" style={{ color: COLORS.foreground }}>
              <p style={{ color: COLORS.mutedForeground }}>Last updated: March 2024</p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                1. Agreement to Terms
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                2. Use License
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                Permission is granted to temporarily download one copy of the materials on Abrahaley&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2" style={{ color: COLORS.mutedForeground }}>
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>Attempting to decompile or reverse engineer any software on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                3. Disclaimer
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                The materials on Abrahaley&apos;s website are provided on an &apos;as is&apos; basis. Abrahaley makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                4. Limitations
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                In no event shall Abrahaley or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Abrahaley&apos;s website.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                5. Accuracy of Materials
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                The materials appearing on Abrahaley&apos;s website could include technical, typographical, or photographic errors. Abrahaley does not warrant that any of the materials on its website are accurate, complete, or current.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: COLORS.foreground }}>
                6. Contact Us
              </h2>
              <p style={{ color: COLORS.mutedForeground }}>
                If you have any questions about these Terms of Service, please contact us at legal@abrahaley.com
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
