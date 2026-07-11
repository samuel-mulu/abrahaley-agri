import type { SVGProps } from 'react'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { COLORS } from '@/lib/constants'

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12.07c0-5.51-4.48-9.99-10-9.99S2 6.56 2 12.07c0 4.98 3.66 9.1 8.44 9.88v-6.99H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.19 2.23.19v2.44h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34v6.99C18.34 21.17 22 17.05 22 12.07Z" />
    </svg>
  )
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10 15.5l5.5-3.5L10 8.5v7Zm12-3.43c0 1.03-.82 1.86-1.85 1.86H4.85C3.82 13.93 3 13.1 3 12.07V9.93c0-1.03.82-1.86 1.85-1.86h15.3c1.03 0 1.85.83 1.85 1.86v2.14Z" />
    </svg>
  )
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.5 6.5a7.46 7.46 0 0 0-10.5 0 7.5 7.5 0 1 0 10.5 10.5l.01-.01 1.74.75-.75-1.74.01-.01A7.45 7.45 0 0 0 17.5 6.5ZM12 19.1a6.1 6.1 0 1 1 0-12.2 6.1 6.1 0 0 1 0 12.2Zm2.67-4.18c-.14-.07-.86-.42-1-.47-.14-.05-.24-.07-.34.07-.1.14-.38.47-.47.57-.09.1-.18.11-.33.04-.14-.07-.59-.22-1.12-.69-.41-.37-.69-.82-.77-.96-.08-.14-.01-.22.06-.29.06-.06.14-.15.21-.22.07-.07.09-.12.14-.2.05-.07.02-.13-.01-.2-.03-.07-.34-.82-.47-1.12-.12-.3-.24-.26-.34-.26-.09 0-.2 0-.31 0-.11 0-.28.04-.43.2-.15.15-.57.56-.57 1.37 0 .81.59 1.6.67 1.71.08.11 1.16 1.77 2.81 2.48.39.17.7.27.94.35.39.12.75.1 1.03.06.31-.05.96-.39 1.1-.77.14-.37.14-.69.1-.77-.04-.08-.14-.14-.29-.21Z" />
    </svg>
  )
}

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.5 4.5h-2.1v5.4c0 1.6-.7 2.7-2.4 2.7-1.4 0-2.4-1-2.4-2.4 0-1.4 1-2.4 2.4-2.4.7 0 1.4.3 1.8.7V6.3c-.4-.1-.8-.1-1.2-.1-3.2 0-5.8 2.7-5.8 5.9s2.6 5.9 5.8 5.9c3.2 0 5.9-2.7 5.9-5.9V4.5h-.1Zm-1 6.5c0 1.7-1.4 3.1-3.1 3.1s-3.1-1.4-3.1-3.1 1.4-3.1 3.1-3.1c.2 0 .5 0 .7.1V9.6c-.2-.1-.4-.1-.7-.1-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5 2.5-1.1 2.5-2.5V11Z" />
    </svg>
  )
}

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/AbrahaleyAgriculture',
    icon: FacebookIcon,
    color: '#1877F2',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: YoutubeIcon,
    color: '#FF0000',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/251911233225',
    icon: WhatsAppIcon,
    color: '#25D366',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/',
    icon: TikTokIcon,
    color: '#000000',
  },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: COLORS.foreground, color: COLORS.card }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">Abrahaley Agriculture</h3>
            <p className="text-sm opacity-75">Premium Ethiopian agricultural crops for global markets.</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-3">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/#products" className="opacity-75 hover:opacity-100 transition-opacity">Sesame</a></li>
              <li><a href="/#products" className="opacity-75 hover:opacity-100 transition-opacity">Cotton</a></li>
              <li><a href="/#products" className="opacity-75 hover:opacity-100 transition-opacity">Maize</a></li>
              <li><a href="/#products" className="opacity-75 hover:opacity-100 transition-opacity">Soybeans</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="opacity-75 hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link href="/#products" className="opacity-75 hover:opacity-100 transition-opacity">Products</Link></li>
              <li><Link href="/contact" className="opacity-75 hover:opacity-100 transition-opacity">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <p className="text-sm opacity-90 mb-2">Addis Ababa, Ethiopia</p>
            <p className="text-sm opacity-90">abrhaleyydeg@gmail.com</p>
            <p className="text-sm opacity-90">+251911233225</p>

            <div className="mt-6">
              <h4 className="font-semibold mb-3">Follow us</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.name}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition hover:opacity-90"
                      style={{ backgroundColor: link.color, color: '#FFFFFF' }}
                    >
                      <Icon className="h-6 w-6" />
                    </a>
                  )
                })}
              </div>
            </div>

            <details className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-white/90">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Location map
                </span>
                <span className="text-xs opacity-70">Tap to expand</span>
              </summary>
              <div className="mt-4 space-y-3">
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950">
                  <iframe
                    src="https://maps.google.com/maps?q=Addis%20Ababa%2C%20Ethiopia&z=15&output=embed"
                    className="w-full aspect-[4/3]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href="https://maps.app.goo.gl/T1WDdis6EGL5RJQH7"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm opacity-75 hover:opacity-100 transition-opacity"
                >
                  Open in Google Maps
                </a>
              </div>
            </details>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: `${COLORS.card}33` }}>
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-75 mb-4 md:mb-0">
              © {new Date().getFullYear()} Abrahaley Agriculture. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm opacity-75 hover:opacity-100 transition-opacity">Privacy</Link>
              <Link href="/terms" className="text-sm opacity-75 hover:opacity-100 transition-opacity">Terms</Link>
              <Link href="/cookies" className="text-sm opacity-75 hover:opacity-100 transition-opacity">Cookies</Link>
              <Link href="/faq" className="text-sm opacity-75 hover:opacity-100 transition-opacity">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
