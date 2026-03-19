'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import { RevealOnScroll } from '@/components/RevealOnScroll'

const EASE_EXPO = [0.16, 1, 0.3, 1] as const

// ── Shared card wrapper ──────────────────────────────────────────
function BentoCard({
  children,
  style,
  delay = 0,
}: {
  children: React.ReactNode
  style?: React.CSSProperties
  delay?: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <RevealOnScroll delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: '#0D0D12',
          border: hovered ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(255,255,255,0.07)',
          borderRadius: '20px',
          padding: '32px',
          position: 'relative',
          overflow: 'hidden',
          transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
          transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1), border-color 400ms ease',
          height: '100%',
          ...style,
        }}
      >
        {/* Gradient border glow on hover */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            padding: '1px',
            background:
              'linear-gradient(135deg, rgba(255,159,10,0.4), rgba(255,107,53,0.15), transparent 60%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 350ms ease',
            pointerEvents: 'none',
          }}
        />
        {children}
      </div>
    </RevealOnScroll>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: '11px',
        letterSpacing: '0.1em',
        color: '#FF9F0A',
        textTransform: 'uppercase',
        marginBottom: '12px',
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  )
}

// ── Card 1: Prospect Intelligence ────────────────────────────────
const SIGNALS = [
  'Just raised Series A ($12M)',
  'Posted about scaling SDR team',
  'Tech stack: HubSpot + Gong',
  'Previously at Salesforce (7yr)',
]

function ProspectCard() {
  const [visibleCount, setVisibleCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })

  useEffect(() => {
    if (!isInView) return
    setVisibleCount(0)
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleCount(i)
      if (i >= SIGNALS.length) {
        setTimeout(() => {
          setVisibleCount(0)
          i = 0
        }, 2000)
      }
    }, 700)
    return () => clearInterval(interval)
  }, [isInView])

  return (
    <div
      ref={ref}
      style={{
        marginTop: '28px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px',
        padding: '20px 24px',
      }}
    >
      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF9F0A, #FF6B35)',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontWeight: 600,
            color: 'white',
          }}
        >
          SC
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '15px', color: '#F2F2F7' }}>Sarah Chen</div>
          <div style={{ fontSize: '13px', color: '#8E8EA0' }}>VP Sales · Acme Corp</div>
        </div>
      </div>

      {/* Signals */}
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '0.1em',
          color: '#52525E',
          marginBottom: '10px',
          textTransform: 'uppercase',
        }}
      >
        Research Signals
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <AnimatePresence>
          {SIGNALS.slice(0, visibleCount).map((signal, i) => (
            <motion.div
              key={signal}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              style={{
                background: 'rgba(255,159,10,0.1)',
                border: '1px solid rgba(255,159,10,0.25)',
                borderRadius: '980px',
                padding: '5px 12px',
                fontSize: '12px',
                color: '#FF9F0A',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>✦</span>
              {signal}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Card 2: Speed ────────────────────────────────────────────────
function SpeedCard() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const start = performance.now()
    const duration = 10000

    const tick = (now: number) => {
      const elapsed = (now - start) % duration
      setProgress((elapsed / duration) * 100)
      requestAnimationFrame(tick)
    }
    const id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [isInView])

  return (
    <div ref={ref}>
      <div style={{ fontSize: '64px', fontWeight: 700, letterSpacing: '-0.04em', color: '#F2F2F7', lineHeight: 1 }}>
        <AnimatedCounter target={10} suffix="s" />
      </div>
      <div style={{ fontSize: '18px', fontWeight: 600, color: '#F2F2F7', marginTop: '8px', letterSpacing: '-0.02em' }}>
        From URL to email. Every time.
      </div>
      <div style={{ fontSize: '14px', color: '#8E8EA0', marginTop: '8px', lineHeight: 1.6 }}>
        No research. No templates. Just paste and send.
      </div>
      {/* Progress bar */}
      <div
        style={{
          height: '3px',
          borderRadius: '2px',
          background: 'rgba(255,255,255,0.07)',
          width: '100%',
          marginTop: '24px',
          position: 'relative',
          overflow: 'visible',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: '2px',
            background: 'linear-gradient(90deg, #FF9F0A, #FF6B35)',
            width: `${progress}%`,
            transition: 'width 0.1s linear',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: '-4px',
              top: '-4px',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#E8C547',
              boxShadow: '0 0 8px rgba(232,197,71,0.8)',
            }}
          />
        </div>
      </div>
    </div>
  )
}

// ── Card 3: Quality ──────────────────────────────────────────────
function QualityCard() {
  const [showTemplate, setShowTemplate] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowTemplate((v) => !v)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <div style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.03em', color: '#F2F2F7', lineHeight: 1, marginBottom: '12px' }}>
        0 templates used.
      </div>
      <div style={{ fontSize: '14px', color: '#8E8EA0', lineHeight: 1.6, marginBottom: '24px' }}>
        Every word written fresh. Every email feels like it took 20 minutes to write.
      </div>

      {/* Word swap animation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          height: '36px',
          position: 'relative',
        }}
      >
        <AnimatePresence mode="wait">
          {showTemplate ? (
            <motion.div
              key="template"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ position: 'relative', display: 'inline-block' }}
            >
              <span style={{ fontSize: '22px', fontWeight: 600, color: '#F87171' }}>Template</span>
              <svg
                style={{ position: 'absolute', top: '50%', left: '-4px', right: '-4px', transform: 'translateY(-50%)' }}
                height="3"
                viewBox="0 0 120 3"
                fill="none"
              >
                <motion.path
                  d="M0 1.5 L120 1.5"
                  stroke="#F87171"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </svg>
            </motion.div>
          ) : (
            <motion.span
              key="personalized"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ fontSize: '22px', fontWeight: 600, color: '#34D399' }}
            >
              Personalized
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Card 4: Sequences ────────────────────────────────────────────
const SEQUENCE_STEPS = [
  { day: 'Day 1', label: 'Initial email', type: 'Email', delay: 0 },
  { day: 'Day 3', label: 'LinkedIn DM', type: 'LinkedIn', delay: 0.65 },
  { day: 'Day 7', label: 'Follow-up', type: 'Email', delay: 1.3 },
]

function SequencesCard() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref}>
      <div style={{ fontSize: '14px', color: '#8E8EA0', lineHeight: 1.6, marginBottom: '32px' }}>
        3-step drips where every follow-up is aware of the last. Pacing auto-adjusted to seniority.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {SEQUENCE_STEPS.map((step, i) => (
          <div key={step.day} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            {/* Node + line */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: step.delay + 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#FF9F0A',
                  animation: isInView ? `ripple 2s ease-out infinite` : 'none',
                  animationDelay: `${step.delay}s`,
                  flexShrink: 0,
                  marginTop: '2px',
                }}
              />
              {i < SEQUENCE_STEPS.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={isInView ? { height: '40px' } : {}}
                  transition={{ delay: step.delay + 0.4, duration: 0.5 }}
                  style={{
                    width: '1px',
                    background: 'rgba(255,159,10,0.25)',
                  }}
                />
              )}
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: step.delay + 0.3, duration: 0.5 }}
              style={{ paddingBottom: i < SEQUENCE_STEPS.length - 1 ? '12px' : 0 }}
            >
              <div style={{ fontSize: '12px', color: '#52525E', marginBottom: '2px' }}>{step.day}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', color: '#F2F2F7', fontWeight: 500 }}>{step.label}</span>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '980px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#8E8EA0',
                  }}
                >
                  {step.type}
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Card 5: Analytics ────────────────────────────────────────────
const ANALYTICS_ROWS = [
  { name: 'Sarah Chen', subject: 'Your Series A →', status: 'Replied', statusColor: '#34D399', statusBg: 'rgba(52,211,153,0.15)', statusBorder: 'rgba(52,211,153,0.3)' },
  { name: 'James Park', subject: 'Scaling outbound...', status: 'Opened 2h ago', statusColor: '#FF9F0A', statusBg: 'rgba(255,159,10,0.12)', statusBorder: 'rgba(255,159,10,0.3)' },
  { name: 'Mira Santos', subject: 'Quick re: hiring', status: 'Clicked', statusColor: '#E8C547', statusBg: 'rgba(232,197,71,0.15)', statusBorder: 'rgba(232,197,71,0.3)' },
]

function AnalyticsCard() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} style={{ width: '100%' }}>
      <div style={{ fontSize: '14px', color: '#8E8EA0', lineHeight: 1.6, marginBottom: '20px' }}>
        Real-time open and click tracking. Follow up when they&apos;re thinking about you — not a week later.
      </div>

      {/* Table header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr auto',
          gap: '8px',
          padding: '8px 12px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          marginBottom: '4px',
        }}
      >
        {['Prospect', 'Subject', 'Status'].map((h) => (
          <span key={h} style={{ fontSize: '10px', letterSpacing: '0.08em', color: '#52525E', textTransform: 'uppercase' }}>
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      {ANALYTICS_ROWS.map((row, i) => (
        <motion.div
          key={row.name}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr auto',
            gap: '8px',
            padding: '10px 12px',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: '13px', color: '#F2F2F7', fontWeight: 500 }}>{row.name}</span>
          <span style={{ fontSize: '13px', color: '#8E8EA0' }}>{row.subject}</span>
          <span
            style={{
              fontSize: '11px',
              padding: '3px 10px',
              borderRadius: '980px',
              background: row.statusBg,
              border: `1px solid ${row.statusBorder}`,
              color: row.statusColor,
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <span
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: row.statusColor,
                flexShrink: 0,
              }}
            />
            {row.status}
          </span>
        </motion.div>
      ))}
    </div>
  )
}

// ── Main export ──────────────────────────────────────────────────
export function Features() {
  return (
    <section
      id="features"
      style={{
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1140px', margin: '0 auto' }}>

        {/* Eyebrow */}
        <RevealOnScroll>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '0.1em',
              color: '#FF9F0A',
              textAlign: 'center',
              marginBottom: '16px',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}
          >
            Capabilities
          </p>
        </RevealOnScroll>

        {/* Headline */}
        <RevealOnScroll delay={0.1}>
          <h2
            style={{
              fontSize: 'clamp(36px, 4vw, 52px)',
              fontWeight: 600,
              letterSpacing: '-0.035em',
              textAlign: 'center',
              marginBottom: '64px',
              color: '#F2F2F7',
              lineHeight: 1.1,
            }}
          >
            Everything you need to close.
          </h2>
        </RevealOnScroll>

        {/* Bento grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '14px',
          }}
        >
          {/* Card 1: Prospect Intelligence — spans 7 cols, 2 rows */}
          <div style={{ gridColumn: 'span 7' }}>
            <BentoCard delay={0} style={{ minHeight: '400px' }}>
              <Eyebrow>Research</Eyebrow>
              <h3
                style={{
                  fontSize: '26px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: '#F2F2F7',
                  marginBottom: '12px',
                  lineHeight: 1.2,
                }}
              >
                Intelligence that makes every email land.
              </h3>
              <p style={{ fontSize: '14px', color: '#8E8EA0', lineHeight: 1.7 }}>
                We read their LinkedIn, recent posts, funding rounds, and team changes. Every email references real signals — not merge fields.
              </p>
              <ProspectCard />
            </BentoCard>
          </div>

          {/* Cards 2 + 3 stacked in remaining 5 cols */}
          <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Card 2: Speed */}
            <BentoCard delay={0.1} style={{ minHeight: '180px' }}>
              <Eyebrow>Speed</Eyebrow>
              <SpeedCard />
            </BentoCard>

            {/* Card 3: Quality */}
            <BentoCard delay={0.15} style={{ minHeight: '180px' }}>
              <Eyebrow>Quality</Eyebrow>
              <QualityCard />
            </BentoCard>
          </div>

          {/* Card 4: Sequences — spans 5 cols */}
          <div style={{ gridColumn: 'span 5' }}>
            <BentoCard delay={0.2} style={{ minHeight: '360px' }}>
              <Eyebrow>Automation</Eyebrow>
              <h3
                style={{
                  fontSize: '24px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: '#F2F2F7',
                  marginBottom: '12px',
                }}
              >
                Sequences that remember.
              </h3>
              <SequencesCard />
            </BentoCard>
          </div>

          {/* Card 5: Analytics — spans 7 cols */}
          <div style={{ gridColumn: 'span 7' }}>
            <BentoCard delay={0.25} style={{ minHeight: '180px' }}>
              <Eyebrow>Intelligence</Eyebrow>
              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: '#F2F2F7',
                  marginBottom: '12px',
                }}
              >
                Know the perfect moment to follow up.
              </h3>
              <AnalyticsCard />
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  )
}
