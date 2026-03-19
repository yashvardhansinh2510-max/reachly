'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MagneticButton } from '@/components/MagneticButton'
import { RevealOnScroll } from '@/components/RevealOnScroll'

const EASE_EXPO = [0.16, 1, 0.3, 1] as const

const LOADING_MESSAGES = [
  'Researching prospect...',
  'Reading their LinkedIn...',
  'Crafting your email...',
  'Personalizing copy...',
]

const QUICK_FILL_CHIPS = [
  { label: 'Sarah Chen, VP Sales', url: 'linkedin.com/in/sarah-chen' },
  { label: 'James Park, Founder', url: 'linkedin.com/in/james-park' },
  { label: 'Mira Santos, CTO', url: 'linkedin.com/in/mira-santos' },
]

const MOCK_OUTPUT = {
  prospectName: 'Sarah',
  company: 'Acme Corp',
  researchSignals: [
    'Just raised Series A ($12M)',
    'Scaling SDR team (posted 3d ago)',
    'Tech stack: HubSpot + Gong',
    'Ex-Salesforce (7 years)',
  ],
  email: {
    subject: 'Congrats on the Series A — quick thought',
    body: `Sarah,\n\nSaw the $12M raise — congrats. Scaling the SDR team while keeping outreach quality high is one of the hardest parts of that phase.\n\nMost teams at your stage burn through templates that get ignored. Reachly writes emails that reference real signals from a prospect's LinkedIn — funding, posts, stack — in about 10 seconds per contact.\n\nWorth a 15-minute look? Happy to show you the product live.\n\n— [Your name]`,
  },
  dm: {
    body: `Hey Sarah — saw the Series A announcement, congrats! Scaling outbound at that pace is tricky. Built something that writes hyper-personalized cold emails from LinkedIn profiles in ~10s. Happy to show you if you're expanding the SDR function?`,
  },
  followUp: {
    subject: 'Re: Congrats on the Series A — quick thought',
    body: `Sarah,\n\nCircling back on this — I know the timing post-raise is hectic.\n\nOne thing I didn't mention: we've seen teams at your stage cut email writing time by ~80% while tripling reply rates. Takes 10 minutes to set up.\n\nStill worth a look?`,
  },
}

type OutputData = typeof MOCK_OUTPUT
type TabKey = 'email' | 'dm' | 'followUp'

function useTypewriter(text: string, speed = 18) {
  const [displayed, setDisplayed] = useState('')
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setIsDone(false)
    if (!text) return
    let i = 0
    const id = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        setIsDone(true)
        clearInterval(id)
      }
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])

  return { displayed, isDone }
}

export function LiveDemo() {
  const [url, setUrl] = useState('')
  const [product, setProduct] = useState('')
  const [showProduct, setShowProduct] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [output, setOutput] = useState<OutputData | null>(null)
  const [activeTab, setActiveTab] = useState<TabKey>('email')
  const [copiedTab, setCopiedTab] = useState<TabKey | null>(null)
  const loadingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Show product textarea when URL is entered
  useEffect(() => {
    setShowProduct(url.trim().length > 0)
  }, [url])

  // Cycle loading messages
  useEffect(() => {
    if (status === 'loading') {
      let i = 0
      loadingIntervalRef.current = setInterval(() => {
        i = (i + 1) % LOADING_MESSAGES.length
        setLoadingMsg(i)
      }, 1500)
    } else {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current)
      setLoadingMsg(0)
    }
    return () => {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current)
    }
  }, [status])

  const handleChipClick = (chip: typeof QUICK_FILL_CHIPS[0]) => {
    setUrl(chip.url)
    setProduct('Reachly — AI tool that writes hyper-personalized cold emails from LinkedIn profiles in 10 seconds.')
    setTimeout(() => handleGenerate(chip.url), 300)
  }

  const handleGenerate = async (overrideUrl?: string) => {
    const targetUrl = overrideUrl ?? url
    if (!targetUrl.trim()) return
    setStatus('loading')
    setOutput(null)

    try {
      const res = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          linkedinUrl: targetUrl,
          productDescription: product || 'Reachly — AI cold email personalization tool',
          tone: 'Direct, human, confident',
        }),
      })

      if (!res.ok || !res.body) throw new Error('API error')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
      }

      const parsed = JSON.parse(accumulated)
      setOutput(parsed)
      setStatus('success')
    } catch {
      // Fallback to mock output after 3s total
      setTimeout(() => {
        setOutput(MOCK_OUTPUT)
        setStatus('success')
      }, 1000)
    }
  }

  const getTabContent = () => {
    if (!output) return ''
    if (activeTab === 'email') return `Subject: ${output.email.subject}\n\n${output.email.body}`
    if (activeTab === 'dm') return output.dm.body
    return `Subject: ${output.followUp.subject}\n\n${output.followUp.body}`
  }

  const { displayed } = useTypewriter(status === 'success' ? getTabContent() : '', 18)

  const handleCopy = async (tab: TabKey) => {
    const content = getTabContent()
    await navigator.clipboard.writeText(content)
    setCopiedTab(tab)
    setTimeout(() => setCopiedTab(null), 2000)
  }

  return (
    <section
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(255,159,10,0.03) 50%, transparent 100%)',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>

        {/* Header */}
        <RevealOnScroll>
          <p style={{ fontSize: '11px', letterSpacing: '0.1em', color: '#FF9F0A', textAlign: 'center', marginBottom: '16px', textTransform: 'uppercase', fontWeight: 500 }}>
            Live Demo
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 600, letterSpacing: '-0.035em', textAlign: 'center', color: '#F2F2F7', marginBottom: '16px', lineHeight: 1.1 }}>
            Try it right now. No signup required.
          </h2>
        </RevealOnScroll>
        <RevealOnScroll delay={0.2}>
          <p style={{ fontSize: '16px', color: '#8E8EA0', textAlign: 'center', lineHeight: 1.65, letterSpacing: '-0.01em', marginBottom: '56px' }}>
            Paste a LinkedIn URL and see your personalized email generate in real time.
          </p>
        </RevealOnScroll>

        {/* Demo widget */}
        <RevealOnScroll delay={0.3}>
          <div
            style={{
              background: '#0D0D12',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                height: '44px',
                background: 'rgba(255,255,255,0.03)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: '8px',
              }}
            >
              {['#FF5F57', '#FEBC2E', '#28C840'].map((color) => (
                <div key={color} style={{ width: '12px', height: '12px', borderRadius: '50%', background: color }} />
              ))}
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-geist-mono, monospace)', fontSize: '12px', color: '#52525E' }}>
                reachly.so/generate
              </span>
            </div>

            {/* Body */}
            <div style={{ padding: '32px' }}>

              {/* URL input */}
              <label style={{ fontSize: '12px', letterSpacing: '0.06em', color: '#52525E', display: 'block', marginBottom: '8px', textTransform: 'uppercase' }}>
                Who are you reaching?
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="linkedin.com/in/sarah-chen"
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  color: '#F2F2F7',
                  fontFamily: 'var(--font-geist-mono, monospace)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 200ms ease, box-shadow 200ms ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,159,10,0.5)'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,159,10,0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />

              {/* Quick-fill chips */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#52525E' }}>Try →</span>
                {QUICK_FILL_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => handleChipClick(chip)}
                    style={{
                      background: 'rgba(255,159,10,0.1)',
                      border: '1px solid rgba(255,159,10,0.2)',
                      borderRadius: '980px',
                      padding: '4px 12px',
                      fontSize: '12px',
                      color: '#FF9F0A',
                      cursor: 'pointer',
                      transition: 'background 150ms ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,159,10,0.2)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,159,10,0.1)' }}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Product textarea — slides in */}
              <AnimatePresence>
                {showProduct && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ paddingTop: '20px' }}>
                      <label style={{ fontSize: '12px', letterSpacing: '0.06em', color: '#52525E', display: 'block', marginBottom: '8px', textTransform: 'uppercase' }}>
                        What are you selling?
                      </label>
                      <textarea
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        rows={3}
                        placeholder="e.g. AI tool that writes personalized cold emails in 10 seconds"
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.09)',
                          borderRadius: '10px',
                          padding: '12px 16px',
                          fontSize: '14px',
                          color: '#F2F2F7',
                          outline: 'none',
                          resize: 'none',
                          boxSizing: 'border-box',
                          lineHeight: 1.6,
                          transition: 'border-color 200ms ease, box-shadow 200ms ease',
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,159,10,0.5)'
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,159,10,0.1)'
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Generate button */}
              <div style={{ marginTop: '20px' }}>
                <MagneticButton
                  onClick={() => handleGenerate()}
                  disabled={status === 'loading'}
                  style={{
                    width: '100%',
                    height: '48px',
                    background: 'linear-gradient(135deg, #FF9F0A 0%, #FF6B35 100%)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: '#060504',
                    border: 'none',
                    cursor: status === 'loading' ? 'wait' : 'pointer',
                    boxShadow: '0 4px 20px rgba(255,159,10,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    opacity: status === 'loading' ? 0.8 : 1,
                  }}
                >
                  <AnimatePresence mode="wait">
                    {status === 'idle' && (
                      <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        Generate outreach →
                      </motion.span>
                    )}
                    {status === 'loading' && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
                            border: '2px solid rgba(6,5,4,0.25)',
                            borderTopColor: '#060504',
                            borderRadius: '50%',
                            animation: 'spin 0.8s linear infinite',
                          }}
                        />
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={loadingMsg}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                          >
                            {LOADING_MESSAGES[loadingMsg]}
                          </motion.span>
                        </AnimatePresence>
                      </motion.div>
                    )}
                    {status === 'success' && (
                      <motion.span key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        ✓ Done!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticButton>
              </div>

              {/* Output area */}
              <AnimatePresence>
                {output && status === 'success' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 28 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ paddingTop: '28px' }}>
                      {/* Divider */}
                      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: '20px' }} />

                      {/* Research signals */}
                      <div style={{ marginBottom: '20px' }}>
                        <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#52525E', marginBottom: '10px', textTransform: 'uppercase' }}>
                          Research Signals
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {output.researchSignals.map((signal) => (
                            <span
                              key={signal}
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
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tabs */}
                      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '20px', position: 'relative' }}>
                        {(['email', 'dm', 'followUp'] as TabKey[]).map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                              padding: '8px 16px',
                              fontSize: '13px',
                              fontWeight: 500,
                              color: activeTab === tab ? '#F2F2F7' : '#8E8EA0',
                              background: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              borderBottom: activeTab === tab ? '1.5px solid #FF9F0A' : '1.5px solid transparent',
                              transition: 'color 150ms ease',
                              marginBottom: '-1px',
                            }}
                          >
                            {tab === 'email' ? 'Email' : tab === 'dm' ? 'LinkedIn DM' : 'Follow-up'}
                          </button>
                        ))}

                        {/* Copy button */}
                        <button
                          onClick={() => handleCopy(activeTab)}
                          style={{
                            marginLeft: 'auto',
                            padding: '6px 12px',
                            fontSize: '12px',
                            color: copiedTab === activeTab ? '#34D399' : '#8E8EA0',
                            background: 'transparent',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'color 150ms ease',
                            alignSelf: 'center',
                            marginBottom: '8px',
                          }}
                        >
                          {copiedTab === activeTab ? '✓ Copied' : 'Copy'}
                        </button>
                      </div>

                      {/* Content */}
                      <pre
                        style={{
                          fontFamily: 'var(--font-geist-mono, monospace)',
                          fontSize: '13px',
                          lineHeight: 1.8,
                          color: '#D4D4D8',
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          margin: 0,
                        }}
                      >
                        {displayed}
                      </pre>

                      {/* Upgrade CTA */}
                      <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                        <a
                          href="/signup"
                          style={{
                            fontSize: '13px',
                            color: '#FF9F0A',
                            textDecoration: 'none',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.textDecoration = 'underline' }}
                          onMouseLeave={(e) => { e.currentTarget.style.textDecoration = 'none' }}
                        >
                          Want unlimited? →
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
