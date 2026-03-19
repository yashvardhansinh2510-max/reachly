'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MagneticButton } from '@/components/MagneticButton'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '24px',
        paddingRight: '24px',
        transition: 'background 400ms ease, border-color 400ms ease, backdrop-filter 400ms ease',
        background: scrolled ? 'rgba(6,6,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          fontSize: '17px',
          fontWeight: 500,
          letterSpacing: '-0.04em',
          color: '#F2F2F7',
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        Reachly
      </Link>

      {/* Nav links */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          marginLeft: '48px',
          flex: 1,
        }}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              color: '#8E8EA0',
              textDecoration: 'none',
              transition: 'color 150ms ease',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#F2F2F7' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#8E8EA0' }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
        <Link
          href="/login"
          style={{
            fontSize: '14px',
            fontWeight: 400,
            color: '#8E8EA0',
            textDecoration: 'none',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#F2F2F7' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#8E8EA0' }}
        >
          Sign in
        </Link>

        <Link href="/signup" style={{ textDecoration: 'none' }}>
          <MagneticButton
            style={{
              background: '#FF9F0A',
              borderRadius: '980px',
              padding: '7px 16px',
              fontSize: '13px',
              fontWeight: 500,
              color: '#060504',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 0 1px rgba(255,159,10,0.45), 0 2px 8px rgba(255,159,10,0.2)',
              transition: 'box-shadow 200ms ease, transform 200ms ease',
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.currentTarget.style.boxShadow = '0 0 0 1px rgba(255,159,10,0.65), 0 4px 16px rgba(255,159,10,0.35)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.currentTarget.style.boxShadow = '0 0 0 1px rgba(255,159,10,0.45), 0 2px 8px rgba(255,159,10,0.2)'
              e.currentTarget.style.transform = ''
            }}
          >
            Get started free
          </MagneticButton>
        </Link>
      </div>
    </header>
  )
}
