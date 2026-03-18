'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  staggerContainer,
  fadeInUp,
  wordReveal,
  scaleIn,
  EASE_OUT_EXPO,
} from '@/lib/animations'

// ── Trusted company names (text logos) ──────────────────────
const TRUST_LOGOS = ['Sourcery', 'Meridian', 'Vantage', 'Loomify', 'Archetype', 'Helios']

// ── Hero headline split into words for reveal animation ─────
const HEADLINE_LINE1 = ['Cold', 'emails', 'that']
const HEADLINE_LINE2 = ['actually', 'get', 'replies.']

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  // Scroll-based perspective flatten for product preview
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [8, 0])
  const previewOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3])

  // Spotlight cursor effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* ── Mesh gradient background ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 40%, rgba(255,159,10,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(6,5,4,0) 0%, transparent 50%),
            radial-gradient(ellipse 70% 50% at 50% 90%, rgba(255,107,53,0.05) 0%, transparent 50%)
          `,
          animation: 'mesh-shift 12s ease-in-out infinite alternate',
          opacity: 0.8,
        }}
      />

      {/* ── Spotlight cursor ── */}
      {isHovering && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,159,10,0.06), transparent 70%)`,
          }}
        />
      )}

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        {/* Animated badge */}
        <motion.div variants={scaleIn} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-subtle text-xs text-text-secondary">
            <span
              className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot"
            />
            10,000+ emails generated this week
          </span>
        </motion.div>

        {/* Headline — word by word reveal */}
        <h1 className="mb-6">
          {/* Line 1 */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-0 mb-2">
            {HEADLINE_LINE1.map((word, i) => (
              <span key={word} className="overflow-hidden inline-block">
                <motion.span
                  className="inline-block text-3xl md:text-hero font-display text-text-primary"
                  style={{ fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }}
                  variants={wordReveal}
                  custom={i}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: i * 0.04 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Line 2 — gradient text */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-0">
            {HEADLINE_LINE2.map((word, i) => (
              <span key={word} className="overflow-hidden inline-block">
                <motion.span
                  className="inline-block text-3xl md:text-hero font-display"
                  style={{
                    fontFamily: 'var(--font-playfair, "Playfair Display", serif)',
                    background: 'linear-gradient(135deg, #FF9F0A 0%, #FF6B35 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                  variants={wordReveal}
                  custom={i}
                  transition={{
                    duration: 0.7,
                    ease: EASE_OUT_EXPO,
                    delay: (HEADLINE_LINE1.length + i) * 0.04,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>
        </h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeInUp}
          className="text-lg text-text-secondary max-w-lg mb-10 leading-relaxed"
        >
          Paste a LinkedIn URL. Get a hyper-personalized cold email written by
          AI in 10 seconds. Powered by real prospect research.
        </motion.p>

        {/* CTA row */}
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <Link href="/signup">
            <Button variant="primary" size="lg">
              Start for free →
            </Button>
          </Link>
          <button className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
            <span className="flex items-center justify-center w-8 h-8 rounded-full border border-border-subtle">
              ▶
            </span>
            See it in action
          </button>
        </motion.div>

        {/* Trust logos */}
        <motion.div variants={fadeInUp} className="flex flex-col items-center gap-4 mb-20">
          <p className="text-xs text-text-tertiary tracking-widest uppercase">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {TRUST_LOGOS.map((name) => (
              <span
                key={name}
                className="text-sm font-medium text-text-primary"
                style={{ opacity: 0.28 }}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Product preview */}
        <motion.div
          variants={fadeInUp}
          className="w-full max-w-4xl"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{
              rotateX,
              opacity: previewOpacity,
              transformOrigin: 'center top',
            }}
          >
            {/* Glow halo */}
            <div
              className="absolute inset-0 pointer-events-none rounded-xl"
              style={{
                boxShadow: '0 0 80px rgba(255,159,10,0.12), 0 0 160px rgba(255,159,10,0.05)',
              }}
            />
            <ProductPreviewMockup />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// ── Product preview mockup (simplified dashboard screenshot) ──
function ProductPreviewMockup() {
  return (
    <div
      className="relative w-full rounded-xl border border-border-subtle overflow-hidden"
      style={{
        background: 'var(--bg-surface)',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 h-9 border-b border-border-subtle" style={{ background: 'var(--bg-elevated)' }}>
        <span className="w-3 h-3 rounded-full bg-destructive/70" />
        <span className="w-3 h-3 rounded-full bg-accent-warm/70" />
        <span className="w-3 h-3 rounded-full bg-success/70" />
        <div
          className="ml-3 px-4 py-1 rounded text-xs text-text-tertiary border border-border-subtle"
          style={{ background: 'var(--bg-void)' }}
        >
          app.reachly.io/dashboard/generate
        </div>
      </div>

      {/* App UI */}
      <div className="flex h-64 md:h-80">
        {/* Sidebar */}
        <div className="w-40 border-r border-border-subtle p-3 flex flex-col gap-1 shrink-0">
          <div className="text-sm font-medium text-text-primary mb-3 px-2" style={{ fontFamily: 'var(--font-playfair, serif)' }}>Reachly</div>
          {['Generate', 'Sequences', 'Prospects', 'Sent'].map((item, i) => (
            <div
              key={item}
              className={`px-2 py-1.5 rounded text-xs ${i === 0 ? 'bg-elevated text-text-primary' : 'text-text-tertiary'}`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main content: 42/58 split */}
        <div className="flex-1 flex">
          {/* Input panel */}
          <div className="border-r border-border-subtle p-4 flex flex-col gap-3" style={{ width: '42%' }}>
            <div className="text-xs text-text-tertiary tracking-widest uppercase">Who are you reaching?</div>
            <div className="bg-void rounded px-2 py-1.5 text-xs text-text-secondary border border-accent/30" style={{ boxShadow: '0 0 0 3px rgba(255,159,10,0.1)' }}>
              linkedin.com/in/sarah-chen
            </div>
            <div className="bg-void rounded px-2 py-1.5 text-xs text-text-tertiary border border-border-subtle">
              acmecorp.io
            </div>
            <div className="bg-void rounded px-2 py-2 text-xs text-text-tertiary border border-border-subtle flex-1" style={{ minHeight: 48 }}>
              Reachly — AI outreach personalization...
            </div>
            <div className="flex gap-1">
              {['Direct', 'Casual', 'Executive', 'F→F'].map((t, i) => (
                <div key={t} className={`flex-1 text-center text-xs py-1 rounded border ${i === 1 ? 'border-accent/40 text-accent bg-accent/10' : 'border-border-subtle text-text-tertiary'}`}>
                  {t}
                </div>
              ))}
            </div>
            <div
              className="w-full text-center text-xs py-2 rounded font-medium text-black"
              style={{ background: 'var(--accent-primary)', boxShadow: '0 0 16px rgba(255,159,10,0.3)' }}
            >
              Generate outreach →
            </div>
          </div>

          {/* Output panel */}
          <div className="flex-1 p-4 flex flex-col gap-3">
            <div className="flex gap-4 border-b border-border-subtle pb-2">
              {['Email', 'LinkedIn DM', 'Follow-up'].map((t, i) => (
                <span key={t} className={`text-xs pb-1 ${i === 0 ? 'text-text-primary border-b border-accent' : 'text-text-tertiary'}`}>
                  {t}
                </span>
              ))}
            </div>
            <div className="rounded border border-border-subtle overflow-hidden" style={{ background: 'var(--bg-void)' }}>
              <div className="px-3 py-2 border-b border-border-subtle">
                <div className="text-xs text-text-tertiary tracking-widest uppercase mb-1">Subject</div>
                <div className="text-xs text-text-primary font-medium">your Series A → outreach volume?</div>
              </div>
              <div className="px-3 py-2 text-xs leading-relaxed text-text-secondary font-mono">
                Hi <span className="text-text-primary">Sarah</span>,<br />
                Congrats on the Series A — saw the TechCrunch piece...
              </div>
            </div>
            <div className="flex gap-1 flex-wrap">
              {['Just raised Series A', 'Posted about outbound', 'Team grew 3×'].map(s => (
                <span key={s} className="text-xs px-2 py-0.5 rounded border border-border-subtle text-text-tertiary">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
