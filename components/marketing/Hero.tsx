'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MagneticButton } from '@/components/MagneticButton'
import { RevealOnScroll } from '@/components/RevealOnScroll'

const TRUST_LOGOS = ['Sourcery', 'Meridian', 'Vantage', 'Loomify', 'Archetype', 'Helios']

const LINE1 = ['Cold', 'emails', 'that']
const LINE2 = ['actually', 'get', 'replies.']

const EASE_EXPO = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const { scrollY } = useScroll()
  const rotateX = useTransform(scrollY, [0, 600], [14, 0])
  const mockupOpacity = useTransform(scrollY, [0, 400], [1, 0.7])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '120px',
        paddingBottom: '80px',
        paddingLeft: '24px',
        paddingRight: '24px',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Mesh gradient background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(255,159,10,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 20%, rgba(255,107,53,0.05) 0%, transparent 50%),
            radial-gradient(ellipse 100% 80% at 50% 100%, rgba(255,159,10,0.04) 0%, transparent 60%)
          `,
          animation: 'meshShift 12s ease-in-out infinite alternate',
        }}
      />

      {/* Cursor spotlight */}
      {isHovering && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: mousePos.x,
            top: mousePos.y,
            width: 700,
            height: 700,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,159,10,0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
            transition: 'left 0.08s linear, top 0.08s linear',
            zIndex: 0,
          }}
        />
      )}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '760px', width: '100%' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            padding: '6px 14px',
            borderRadius: '980px',
            marginBottom: '32px',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#34D399',
              flexShrink: 0,
              animation: 'dotPulse 2s ease-in-out infinite',
            }}
          />
          <span style={{ fontSize: '13px', color: 'rgba(245,240,232,0.6)', letterSpacing: '-0.01em' }}>
            10,000+ emails generated this week
          </span>
        </motion.div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(56px, 6vw, 88px)',
            lineHeight: 1.0,
            letterSpacing: '-0.04em',
            fontWeight: 600,
            margin: '0 0 24px',
            color: '#F2F2F7',
          }}
        >
          {/* Line 1 */}
          <span style={{ display: 'block' }}>
            {LINE1.map((word, i) => (
              <span
                key={word}
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  marginRight: '0.22em',
                  verticalAlign: 'bottom',
                }}
              >
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    ease: EASE_EXPO,
                    delay: i * 0.055,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>

          {/* Line 2 — gradient words */}
          <span style={{ display: 'block', marginTop: '0.04em' }}>
            {LINE2.map((word, i) => (
              <span
                key={word}
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  marginRight: '0.22em',
                  verticalAlign: 'bottom',
                }}
              >
                <motion.span
                  style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, #FF9F0A 0%, #FF6B35 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    paddingBottom: '0.12em',
                  }}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    ease: EASE_EXPO,
                    delay: 0.22 + i * 0.055,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <RevealOnScroll delay={0.5} className="">
          <p
            style={{
              fontSize: '18px',
              color: '#8E8EA0',
              maxWidth: '460px',
              margin: '0 auto 40px',
              lineHeight: 1.65,
              letterSpacing: '-0.01em',
            }}
          >
            Paste a LinkedIn URL. Get a hyper-personalized cold email written by AI in 10 seconds.
          </p>
        </RevealOnScroll>

        {/* CTA buttons */}
        <RevealOnScroll delay={0.65}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '48px',
            }}
          >
            <Link href="/signup" style={{ textDecoration: 'none' }}>
              <MagneticButton
                style={{
                  background: '#FF9F0A',
                  borderRadius: '980px',
                  padding: '14px 28px',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#060504',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow:
                    '0 0 0 1px rgba(255,159,10,0.55), 0 4px 16px rgba(255,159,10,0.35), 0 0 40px rgba(255,159,10,0.12)',
                }}
              >
                Start for free →
              </MagneticButton>
            </Link>

            <button
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '980px',
                padding: '14px 24px',
                fontSize: '15px',
                color: '#8E8EA0',
                cursor: 'pointer',
                transition: 'border-color 200ms ease, color 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                e.currentTarget.style.color = '#F2F2F7'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                e.currentTarget.style.color = '#8E8EA0'
              }}
            >
              ▶ See it in action
            </button>
          </div>
        </RevealOnScroll>

        {/* Trust logos */}
        <RevealOnScroll delay={0.8}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <span
              style={{
                fontSize: '11px',
                letterSpacing: '0.12em',
                color: '#52525E',
                textTransform: 'uppercase',
              }}
            >
              Trusted by teams at
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {TRUST_LOGOS.map((name) => (
                <span
                  key={name}
                  style={{
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.2)',
                    transition: 'color 200ms ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.2)' }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Product mockup */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '960px',
          marginTop: '64px',
          perspective: '1200px',
        }}
      >
        {/* Glow underneath */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: 0,
            right: 0,
            height: '200px',
            background:
              'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,159,10,0.12), transparent)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          style={{
            rotateX,
            opacity: mockupOpacity,
            transformPerspective: 1200,
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.07), 0 40px 80px rgba(0,0,0,0.7), 0 0 100px rgba(255,159,10,0.06)',
          }}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Dashboard mockup */}
          <div
            style={{
              background: '#0A0A0F',
              height: '480px',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                height: '40px',
                background: 'rgba(255,255,255,0.02)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '16px',
                gap: '8px',
                flexShrink: 0,
              }}
            >
              {['#FF5F57', '#FEBC2E', '#28C840'].map((color) => (
                <div key={color} style={{ width: '12px', height: '12px', borderRadius: '50%', background: color }} />
              ))}
              {/* URL bar */}
              <div
                style={{
                  marginLeft: '20px',
                  flex: 1,
                  maxWidth: '260px',
                  height: '22px',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: '6px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '8px',
                  gap: '6px',
                }}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,159,10,0.5)', flexShrink: 0 }} />
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '-0.01em' }}>reachly.app/generate</span>
              </div>
            </div>

            {/* App body */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              {/* Sidebar */}
              <div
                style={{
                  width: '52px',
                  background: '#070709',
                  borderRight: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: '16px',
                  gap: '6px',
                  flexShrink: 0,
                }}
              >
                {/* Logo mark */}
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: 'rgba(255,159,10,0.15)',
                    border: '1px solid rgba(255,159,10,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#FF9F0A' }}>R</span>
                </div>
                {/* Nav items */}
                {[
                  { active: true, icon: '✦' },
                  { active: false, icon: '⊟' },
                  { active: false, icon: '◎' },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: item.active ? 'rgba(255,159,10,0.12)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: '14px', color: item.active ? '#FF9F0A' : 'rgba(255,255,255,0.2)' }}>{item.icon}</span>
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px', overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.75)', letterSpacing: '-0.02em' }}>Generate email</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {['Email', 'DM', 'Follow-up'].map((tab, i) => (
                      <div
                        key={tab}
                        style={{
                          fontSize: '10px',
                          padding: '3px 8px',
                          borderRadius: '5px',
                          background: i === 0 ? 'rgba(255,159,10,0.15)' : 'transparent',
                          color: i === 0 ? '#FF9F0A' : 'rgba(255,255,255,0.3)',
                          border: i === 0 ? '1px solid rgba(255,159,10,0.3)' : '1px solid transparent',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {tab}
                      </div>
                    ))}
                  </div>
                </div>

                {/* URL input */}
                <div
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,159,10,0.25)',
                    borderRadius: '9px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 0 0 3px rgba(255,159,10,0.06)',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'rgba(255,159,10,0.6)' }}>🔗</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', letterSpacing: '-0.01em' }}>linkedin.com/in/sarah-chen-vp</span>
                  <div style={{ marginLeft: 'auto', width: '16px', height: '16px', borderRadius: '50%', background: 'rgba(52,211,153,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '9px', color: '#34D399' }}>✓</span>
                  </div>
                </div>

                {/* Research signals */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {['VP Marketing', 'Raised $12M', 'Posted about PLG'].map((signal) => (
                    <div
                      key={signal}
                      style={{
                        fontSize: '10px',
                        padding: '3px 9px',
                        borderRadius: '980px',
                        background: 'rgba(255,159,10,0.1)',
                        border: '1px solid rgba(255,159,10,0.2)',
                        color: 'rgba(255,159,10,0.85)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {signal}
                    </div>
                  ))}
                </div>

                {/* Email preview card */}
                <div
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Subject</span>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
                  </div>
                  <p style={{ margin: 0, fontSize: '11px', fontWeight: 500, color: '#FF9F0A', letterSpacing: '-0.02em' }}>
                    Your PLG post + a quick idea for Sarah
                  </p>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {[
                      'Hi Sarah,',
                      'Loved your recent post on PLG at scale — especially the insight',
                      'about activation rates. We help teams like yours turn cold',
                      'outreach into replies in under 10 seconds...',
                    ].map((line, i) => (
                      <p
                        key={i}
                        style={{
                          margin: 0,
                          fontSize: '10.5px',
                          color: i === 0 ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.35)',
                          letterSpacing: '-0.01em',
                          lineHeight: 1.5,
                          fontWeight: i === 0 ? 500 : 400,
                        }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  {/* Fade-out gradient */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '40px',
                      background: 'linear-gradient(transparent, #0A0A0F)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div
                    style={{
                      flex: 1,
                      height: '32px',
                      background: '#FF9F0A',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <span style={{ fontSize: '11px', fontWeight: 600, color: '#060504', letterSpacing: '-0.02em' }}>Send email →</span>
                  </div>
                  <div
                    style={{
                      height: '32px',
                      padding: '0 14px',
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em' }}>Copy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
