import Link from 'next/link'
import { COLORS } from '@/lib/constants'

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for could not be found.',
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: COLORS.background }}>
      <div className="text-center max-w-md">
        <h1
          className="text-6xl md:text-7xl font-bold mb-4"
          style={{ color: COLORS.primary }}
        >
          404
        </h1>
        <h2
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ color: COLORS.foreground }}
        >
          Page Not Found
        </h2>
        <p
          className="text-lg mb-8"
          style={{ color: COLORS.mutedForeground }}
        >
          Sorry, the page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-lg font-semibold transition-all"
          style={{
            backgroundColor: COLORS.primary,
            color: COLORS.primaryForeground,
          }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}
