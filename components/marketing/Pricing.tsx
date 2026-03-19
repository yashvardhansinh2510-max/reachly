'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EASE_OUT_EXPO } from '@/lib/animations'

const FREE_FEATURES = [
  '10 AI generations / month',
  'Email + LinkedIn DM output',
  'Basic prospect research',
  'Copy & paste workflow',
]

const PRO_FEATURES = [
  'Unlimited generations',
  'Email + LinkedIn DM + Follow-ups',
  'Deep prospect research (LinkedIn, news)',
  'Sequence builder (3-step)',
  'Email sending via connected inbox',
  'Open & click tracking',
  'Priority support',
]

function CheckIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M2.5 7L5.5 10L11.5 4"
        stroke={muted ? 'var(--text-tertiary)' : 'var(--accent-primary)'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Pricing() {
  const [annual, setAnnual] = useState(false)
  const proPrice = annual ? 39 : 49

  return (
    <section id="pricing" className="py-24 lg:py-32 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center mb-4"
        >
          <span className="text-xs tracking-widest uppercase text-text-tertiary">Pricing</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 }}
          className="text-2xl text-text-primary text-center mb-3"
          style={{ fontFamily: 'var(--font-playfair, serif)', fontWeight: 400 }}
        >
          Simple, honest pricing
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm text-text-secondary text-center mb-10"
        >
          Start free. Upgrade when you&apos;re ready to scale.
        </motion.p>

        {/* Monthly / Annual toggle */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className={`text-sm transition-colors duration-150 ${!annual ? 'text-text-primary' : 'text-text-tertiary'}`}>
            Monthly
          </span>
          <button
            onClick={() => setAnnual((a) => !a)}
            className="relative w-11 h-6 rounded-full border border-border-subtle focus:outline-none"
            style={{ background: annual ? 'var(--accent-primary)' : 'var(--bg-elevated)' }}
            aria-label="Toggle annual billing"
          >
            <motion.span
              className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white block"
              animate={{ x: annual ? 20 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 40 }}
            />
          </button>
          <span className={`text-sm transition-colors duration-150 ${annual ? 'text-text-primary' : 'text-text-tertiary'}`}>
            Annual{' '}
            <span className="ml-1 text-xs text-success">2 months free</span>
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

          {/* Free card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="rounded-xl border border-border-subtle p-8"
            style={{ background: '#0D0D12', position: 'relative', zIndex: 1 }}
          >
            <div style={{ position: 'relative', zIndex: 10 }}>
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-1" style={{ color: '#F2F2F7' }}>Free</h3>
                <p className="text-xs text-text-secondary">For individuals getting started</p>
              </div>

              <div className="flex items-baseline gap-1 mb-6">
                <span style={{ fontSize: '56px', fontWeight: 700, color: '#F2F2F7', lineHeight: 1 }}>$0</span>
                <span className="text-sm text-text-tertiary">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-text-secondary">
                    <CheckIcon muted />
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="/signup" className="block">
                <Button variant="outline" size="md" className="w-full">
                  Get started free
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Pro card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.08 }}
            className="rounded-xl p-8 relative"
            style={{
              background: '#0D0D12',
              border: '1px solid rgba(255,159,10,0.3)',
              boxShadow: '0 0 0 1px rgba(255,159,10,0.15), 0 0 40px rgba(255,159,10,0.08)',
            }}
          >
            {/* Most Popular badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2" style={{ zIndex: 20 }}>
              <Badge variant="amber" size="sm">Most Popular</Badge>
            </div>

            <div style={{ position: 'relative', zIndex: 10 }}>
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-1" style={{ color: '#F2F2F7' }}>Pro</h3>
                <p className="text-xs text-text-secondary">For teams that close deals</p>
              </div>

              {/* Animated price */}
              <div className="flex items-baseline gap-1 mb-6" style={{ overflow: 'visible', minHeight: '64px' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={proPrice}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    style={{ fontSize: '56px', fontWeight: 700, color: '#F2F2F7', lineHeight: 1, display: 'inline-block' }}
                  >
                    ${proPrice}
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-text-tertiary">
                  /month{annual ? ', billed annually' : ''}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-text-secondary">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="/signup" className="block">
                <Button variant="primary" size="md" className="w-full">
                  Start Pro →
                </Button>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
