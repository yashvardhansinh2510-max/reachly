import Link from 'next/link'

const footerLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export function Footer() {
  return (
    <footer className="border-t border-border-subtle py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span
            className="text-xl font-normal tracking-tight text-text-primary"
            style={{ fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }}
          >
            Reachly
          </span>
          <p className="text-xs text-text-tertiary">
            Outreach that feels human.
          </p>
        </div>

        {/* Links */}
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-text-tertiary hover:text-text-secondary transition-colors duration-150"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <p className="text-xs text-text-tertiary italic">
          © 2025 Reachly. Built for closers.
        </p>
      </div>
    </footer>
  )
}
