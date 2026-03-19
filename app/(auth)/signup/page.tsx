'use client'

import { useState, useEffect, FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const TESTIMONIALS = [
  {
    quote: "We went from 2% to 31% reply rate in our first week. Our outreach actually sounds like us now.",
    author: "Marcus Webb",
    role: "Head of Sales, Finova",
  },
  {
    quote: "I spent hours personalizing emails before Reachly. Now I do 50 in the time it used to take for 5.",
    author: "Priya Nair",
    role: "Founder, Zephyr Labs",
  },
  {
    quote: "The research signals are scary good. Prospects think we did hours of homework on them.",
    author: "James O'Sullivan",
    role: "AE, CloudStack",
  },
]

type Status = 'idle' | 'submitting' | 'success'

export default function SignupPage() {
  const [idx, setIdx] = useState(0)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 6000)
    return () => clearInterval(t)
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard/generate`,
      },
    })
    if (error) {
      setStatus('idle')
      setError(error.message)
    } else {
      setStatus('success')
    }
  }

  function reset() {
    setStatus('idle')
    setError(null)
    setEmail('')
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel — 55% */}
      <div
        className="hidden lg:flex lg:w-[55%] flex-col justify-center px-16 py-12"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(255,159,10,0.12) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(255,107,53,0.08) 0%, transparent 50%), var(--bg-void)',
        }}
      >
        <div className="max-w-lg">
          <h1 className="font-display text-3xl text-text-primary leading-tight">
            Cold email, finally done right.
          </h1>
          <p className="text-text-secondary text-sm mt-4">
            Join 10,000+ sales teams using Reachly to land more meetings.
          </p>

          {/* Rotating testimonials */}
          <div className="bg-elevated/50 border border-border-subtle rounded-lg p-5 mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-text-primary text-sm leading-relaxed italic">
                  &ldquo;{TESTIMONIALS[idx].quote}&rdquo;
                </p>
                <p className="text-accent text-xs font-semibold mt-2">
                  {TESTIMONIALS[idx].author}
                </p>
                <p className="text-text-secondary text-xs">
                  {TESTIMONIALS[idx].role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right panel — 45% */}
      <div className="flex-1 lg:w-[45%] flex flex-col justify-center items-center px-8 py-12 bg-void">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <p className="font-display text-xl text-text-primary mb-8">Reachly</p>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-text-primary">Create your account</h2>
          <p className="text-text-secondary text-sm mt-1 mb-8">
            No credit card. No password. Just a magic link.
          </p>

          {/* Google OAuth (disabled) */}
          <button
            disabled
            className="w-full flex items-center justify-center gap-3 h-11 rounded-md border border-border-subtle text-text-secondary text-sm relative group cursor-not-allowed opacity-60"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-elevated border border-border-subtle rounded text-xs text-text-secondary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Coming soon — use magic link
            </div>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-subtle" />
            <span className="text-text-tertiary text-xs">or continue with email</span>
            <div className="flex-1 h-px bg-border-subtle" />
          </div>

          {/* Form / Success state */}
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center py-4"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex justify-center mb-4"
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FF9F0A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </motion.div>
                <p className="text-text-primary text-sm font-medium">
                  Check your inbox — link sent to {email}
                </p>
                <p className="text-text-secondary text-xs mt-2">
                  Didn&apos;t get it? Check spam or{' '}
                  <button
                    onClick={reset}
                    className="text-accent underline underline-offset-2 hover:text-amber-400 transition-colors"
                  >
                    try again
                  </button>
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <Input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  disabled={status === 'submitting'}
                />
                {error && (
                  <p className="text-destructive text-xs">{error}</p>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={status === 'submitting'}
                  className="w-full"
                >
                  Send magic link →
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Already have an account */}
          <p className="text-text-secondary text-xs text-center mt-6">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-accent hover:text-amber-400 transition-colors underline underline-offset-2"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
