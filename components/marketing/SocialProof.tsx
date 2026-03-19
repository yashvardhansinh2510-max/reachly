'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCounter } from '@/hooks/use-counter'
import { fadeInUp, staggerContainer, EASE_OUT_EXPO } from '@/lib/animations'

// ── Stats ────────────────────────────────────────────────────
const stats = [
  { label: 'avg reply rate', value: 47, suffix: '%' },
  { label: 'emails sent', value: 10000, suffix: '+', format: (n: number) => n >= 1000 ? `${(n / 1000).toFixed(0)}k` : String(n) },
  { label: 'avg time to send', value: 2, suffix: ' min' },
]

function StatCounter({ stat, play }: { stat: typeof stats[number]; play: boolean }) {
  const count = useCounter(stat.value, play)
  const display = stat.format ? stat.format(count) : String(count)
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-baseline gap-0.5">
        <span className="text-3xl font-semibold text-text-primary tabular-nums">
          {display}
        </span>
        <span className="text-xl text-accent font-medium">{stat.suffix}</span>
      </div>
      <span className="text-sm text-text-secondary">{stat.label}</span>
    </div>
  )
}

// ── Testimonials ─────────────────────────────────────────────
const testimonials = [
  {
    id: 1,
    quote: "We went from a 12% reply rate to 51% in the first two weeks. The research signals are what make the difference — prospects actually respond because the emails feel like homework was done.",
    name: 'Marcus Webb',
    role: 'Head of Sales',
    company: 'Sourcery',
    initials: 'MW',
    color: '#FF9F0A',
  },
  {
    id: 2,
    quote: "I used to spend 25 minutes researching each prospect. Now it's 10 seconds and the output is frankly better than what I was writing myself. It's embarrassing how good it is.",
    name: 'Priya Nair',
    role: 'Founder',
    company: 'Meridian',
    initials: 'PN',
    color: '#34D399',
  },
  {
    id: 3,
    quote: "The sequence builder is what I didn't know I needed. Day 1, Day 3, Day 7 — all contextually connected. Our SDR team books 3x more demos than before.",
    name: 'Jake Thornton',
    role: 'VP Revenue',
    company: 'Vantage',
    initials: 'JT',
    color: '#8B8EFF',
  },
]

function TestimonialCard({ t, index }: { t: typeof testimonials[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: index * 0.1 }}
      className="flex flex-col gap-4 p-6 rounded-xl border border-border-subtle bg-surface"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
    >
      {/* Quote mark */}
      <span className="text-3xl leading-none text-text-tertiary select-none">&ldquo;</span>

      {/* Quote */}
      <p className="text-sm text-text-secondary leading-relaxed flex-1">
        {t.quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-border-subtle">
        {/* Avatar — initial + gradient */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-black flex-shrink-0"
          style={{ background: t.color }}
        >
          {t.initials}
        </div>
        <div>
          <div className="text-sm font-medium text-text-primary">{t.name}</div>
          <div className="text-xs text-text-tertiary">{t.role} · {t.company}</div>
        </div>
      </div>
    </motion.div>
  )
}

// ── Main Component ────────────────────────────────────────────

export function SocialProof() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' })

  return (
    <section className="py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Stats row */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-20 max-w-2xl mx-auto text-center"
        >
          {stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} play={statsInView} />
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-12 bg-border-subtle mx-auto mb-20 opacity-50" />

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
