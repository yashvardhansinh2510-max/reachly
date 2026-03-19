'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeInUp, staggerContainer, EASE_OUT_EXPO } from '@/lib/animations'

const features = [
  {
    id: 'intelligence',
    headline: 'Prospect intelligence in seconds',
    description:
      'We read their LinkedIn, recent posts, company news, and job changes. Your email references real things — not templates. Every message lands like it was written by someone who did their homework.',
    Icon: IconIntelligence,
    side: 'left' as const,
  },
  {
    id: 'sequences',
    headline: 'Sequences that adapt',
    description:
      'Build a 3-step sequence. Every follow-up is aware of the last. Pacing auto-adjusted to prospect seniority. Stop blasting — start having conversations.',
    Icon: IconSequences,
    side: 'right' as const,
  },
  {
    id: 'analytics',
    headline: 'Inbox analytics that close deals',
    description:
      "Know exactly when they opened it, clicked it, forwarded it. Follow up at the perfect moment — not a week later when they've forgotten who you are.",
    Icon: IconAnalytics,
    side: 'left' as const,
  },
]

// ── Custom SVG Icons ─────────────────────────────────────────

function IconIntelligence() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="12" r="7" stroke="#FF9F0A" strokeWidth="1.5" />
      <circle cx="16" cy="12" r="3" fill="#FF9F0A" opacity="0.3" />
      <line x1="16" y1="19" x2="16" y2="26" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="10" y1="24" x2="22" y2="24" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="12" r="1.5" fill="#FF9F0A" />
      <path d="M9 9 L6 7 M23 9 L26 7 M9 15 L6 17 M23 15 L26 17" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

function IconSequences() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="10" height="6" rx="2" stroke="#FF9F0A" strokeWidth="1.5" />
      <rect x="18" y="13" width="10" height="6" rx="2" stroke="#FF9F0A" strokeWidth="1.5" opacity="0.7" />
      <rect x="4" y="20" width="10" height="6" rx="2" stroke="#FF9F0A" strokeWidth="1.5" opacity="0.4" />
      <path d="M14 9 L18 16" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" />
      <path d="M14 23 L18 19" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" opacity="0.5" />
    </svg>
  )
}

function IconAnalytics() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 24 L10 17 L15 20 L20 12 L28 8" stroke="#FF9F0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="17" r="2" fill="#FF9F0A" opacity="0.5" />
      <circle cx="15" cy="20" r="2" fill="#FF9F0A" opacity="0.5" />
      <circle cx="20" cy="12" r="2" fill="#FF9F0A" opacity="0.5" />
      <circle cx="28" cy="8" r="2.5" fill="#FF9F0A" />
      <line x1="4" y1="28" x2="28" y2="28" stroke="#FF9F0A" strokeWidth="1" opacity="0.2" />
      <line x1="4" y1="4" x2="4" y2="28" stroke="#FF9F0A" strokeWidth="1" opacity="0.2" />
    </svg>
  )
}

// ── Feature mockup visuals ───────────────────────────────────

function IntelligenceMockup() {
  return (
    <div className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
      <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
        <div className="w-9 h-9 rounded-full bg-elevated flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FF9F0A22, #FF6B3522)' }} />
        <div>
          <div className="text-sm font-medium text-text-primary">Sarah Chen</div>
          <div className="text-xs text-text-secondary">VP Sales · Acme Corp</div>
        </div>
      </div>
      <div className="text-xs text-text-tertiary tracking-widest uppercase mb-2">Research signals</div>
      {['Just raised Series A', 'Posted about outbound scaling', 'Team grew 3× in 6 months', 'Previously at Salesforce'].map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" style={{ opacity: 1 - i * 0.2 }} />
          <span className="text-xs text-text-secondary">{s}</span>
        </div>
      ))}
    </div>
  )
}

function SequencesMockup() {
  const steps = [
    { day: 'Day 1', label: 'Initial email', type: 'Email' },
    { day: 'Day 3', label: 'LinkedIn DM', type: 'LinkedIn' },
    { day: 'Day 7', label: 'Follow-up', type: 'Email' },
  ]
  return (
    <div className="rounded-xl border border-border-subtle bg-surface p-5 space-y-2" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
      <div className="text-xs text-text-tertiary tracking-widest uppercase mb-3">Sequence: New SDR Outreach</div>
      {steps.map((step) => (
        <div key={step.day} className="flex items-center gap-3 p-3 rounded-md border border-border-subtle bg-elevated">
          <span className="text-xs text-text-tertiary w-10 flex-shrink-0">{step.day}</span>
          <span className="text-sm text-text-primary flex-1">{step.label}</span>
          <span className={`text-xs px-2 py-0.5 rounded border ${step.type === 'Email' ? 'border-accent/25 text-accent bg-accent/10' : 'border-border-subtle text-text-tertiary'}`}>
            {step.type}
          </span>
        </div>
      ))}
      <button className="w-full mt-2 py-2 text-xs text-text-tertiary border border-dashed border-border-subtle rounded-md hover:border-accent/30 hover:text-accent transition-colors">
        + Add step
      </button>
    </div>
  )
}

function AnalyticsMockup() {
  const rows = [
    { name: 'Sarah Chen', subject: 'your Series A →', status: 'Replied', statusColor: 'text-accent', time: '2h ago' },
    { name: 'James Park', subject: 'scaling outbound at...', status: 'Opened', statusColor: 'text-success', time: '4h ago' },
    { name: 'Mira Santos', subject: 'quick Q re: hiring', status: 'Clicked', statusColor: 'text-accent', time: '1d ago' },
  ]
  return (
    <div className="rounded-xl border border-border-subtle bg-surface overflow-hidden" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
      <div className="grid grid-cols-4 gap-2 px-4 py-2 border-b border-border-subtle text-xs text-text-tertiary tracking-wide uppercase">
        <span>Prospect</span><span className="col-span-2">Subject</span><span>Status</span>
      </div>
      {rows.map((row) => (
        <div key={row.name} className="grid grid-cols-4 gap-2 px-4 py-3 border-b border-border-subtle items-center hover:bg-elevated transition-colors">
          <span className="text-xs text-text-primary truncate">{row.name}</span>
          <span className="col-span-2 text-xs text-text-secondary truncate">{row.subject}</span>
          <span className={`text-xs font-medium ${row.statusColor}`}>{row.status}</span>
        </div>
      ))}
    </div>
  )
}

const MOCKUPS = {
  intelligence: IntelligenceMockup,
  sequences: SequencesMockup,
  analytics: AnalyticsMockup,
}

// ── Feature Block ─────────────────────────────────────────────

function FeatureBlock({ feature }: { feature: typeof features[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px', amount: 0.15 })
  const isTextLeft = feature.side === 'left'
  const MockupComponent = MOCKUPS[feature.id as keyof typeof MOCKUPS]

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${isTextLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-20`}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={staggerContainer}
    >
      {/* Text side */}
      <motion.div variants={fadeInUp} className="flex-1 max-w-lg">
        <div className="mb-6">
          <feature.Icon />
        </div>
        <h3 className="text-2xl font-display text-text-primary mb-4" style={{ fontFamily: 'var(--font-playfair, serif)' }}>
          {feature.headline}
        </h3>
        <p className="text-base text-text-secondary leading-relaxed">
          {feature.description}
        </p>
      </motion.div>

      {/* Mockup side */}
      <motion.div variants={fadeInUp} className="flex-1 w-full max-w-lg">
        <MockupComponent />
      </motion.div>
    </motion.div>
  )
}

// ── Main Component ────────────────────────────────────────────

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center mb-20"
        >
          <span className="text-xs tracking-widest uppercase text-text-tertiary">
            Capabilities
          </span>
        </motion.div>

        {/* Feature blocks */}
        <div className="flex flex-col gap-24 lg:gap-32">
          {features.map((feature) => (
            <FeatureBlock key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
