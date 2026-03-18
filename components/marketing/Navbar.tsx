'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 10)
  })

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-16 flex items-center',
        'backdrop-blur-xl transition-all duration-400',
      )}
      style={{ backgroundColor: 'rgba(6,5,4,0.80)' }}
      animate={{
        borderBottomWidth: scrolled ? 1 : 0,
        borderBottomColor: scrolled ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0)',
      }}
      transition={{ duration: 0.4 }}
    >
      <nav className="max-w-7xl mx-auto w-full flex items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-normal tracking-tight text-text-primary"
          style={{ fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }}
        >
          Reachly
        </Link>

        {/* Center nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden md:inline text-sm text-text-secondary hover:text-text-primary transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">Get started free</Button>
          </Link>
        </div>
      </nav>
    </motion.header>
  )
}
