'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SPRING_SNAPPY } from '@/lib/animations'

const LOADING_MESSAGES = [
  'Researching prospect...',
  'Reading their profile...',
  'Crafting your email...',
]

type GenerateButtonProps = {
  state: 'idle' | 'loading' | 'success' | 'error'
  onClick: () => void
  onReset?: () => void
}

export function GenerateButton({ state, onClick, onReset }: GenerateButtonProps) {
  const [msgIndex, setMsgIndex] = useState(0)

  // Cycle loading messages every 800ms while loading
  useEffect(() => {
    if (state !== 'loading') {
      setMsgIndex(0)
      return
    }
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 800)
    return () => clearInterval(interval)
  }, [state])

  // Auto-reset after 1.5s in success state
  useEffect(() => {
    if (state !== 'success') return
    const timeout = setTimeout(() => {
      onReset?.()
    }, 1500)
    return () => clearTimeout(timeout)
  }, [state, onReset])

  // Shared content transition variants
  const contentVariants = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit:    { opacity: 0, y: -8 },
  }
  const contentTransition = { duration: 0.15 }

  // ── Idle ────────────────────────────────────────────────────────────────────
  const idleContent = (
    <motion.div
      key="idle"
      className="flex items-center justify-center gap-2"
      variants={contentVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={contentTransition}
    >
      <span className="text-sm font-medium">Generate outreach →</span>
    </motion.div>
  )

  // ── Loading ─────────────────────────────────────────────────────────────────
  const loadingContent = (
    <motion.div
      key="loading"
      className="flex items-center justify-center gap-2"
      variants={contentVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={contentTransition}
    >
      {/* Spinning loader */}
      <svg
        className="animate-spin h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>

      {/* Cycling message — crossfade via AnimatePresence */}
      <div className="relative overflow-hidden h-5 flex items-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={msgIndex}
            className="text-sm font-medium whitespace-nowrap"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {LOADING_MESSAGES[msgIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  )

  // ── Success ─────────────────────────────────────────────────────────────────
  const successContent = (
    <motion.div
      key="success"
      className="flex items-center justify-center gap-2"
      variants={contentVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={contentTransition}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M3 8l4 4 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </svg>
      <span className="text-sm font-medium">Done!</span>
    </motion.div>
  )

  // ── Error ───────────────────────────────────────────────────────────────────
  const errorContent = (
    <motion.div
      key="error"
      className="flex items-center justify-center gap-2"
      variants={contentVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={contentTransition}
    >
      {/* Red X icon */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
      >
        <path
          d="M4 4l8 8M12 4l-8 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-sm font-medium">Something went wrong</span>
    </motion.div>
  )

  // ── Compute per-state button styles ─────────────────────────────────────────
  const isIdle    = state === 'idle'
  const isLoading = state === 'loading'
  const isSuccess = state === 'success'
  const isError   = state === 'error'

  const baseClasses =
    'w-full h-12 rounded-md flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer select-none disabled:cursor-not-allowed'

  const stateClasses = isSuccess
    ? 'bg-success/20 border border-success/30 text-success'
    : isError
    ? 'bg-destructive/10 border border-destructive/50 text-destructive'
    : 'bg-accent text-black'   // idle + loading both use amber

  const currentContent =
    isIdle    ? idleContent    :
    isLoading ? loadingContent :
    isSuccess ? successContent :
                errorContent

  return (
    <motion.button
      type="button"
      className={[baseClasses, stateClasses].join(' ')}
      onClick={isLoading || isSuccess ? undefined : onClick}
      disabled={isLoading || isSuccess}
      // Hover / tap only on idle state
      whileHover={isIdle ? { scale: 1.02 } : undefined}
      whileTap={isIdle ? { scale: 0.98 } : undefined}
      // Shake on error state
      animate={
        isError
          ? { x: [0, -8, 8, -8, 8, 0] }
          : { x: 0 }
      }
      transition={
        isError
          ? { duration: 0.4, ease: 'easeInOut' }
          : SPRING_SNAPPY
      }
      style={
        (isIdle || isLoading)
          ? { boxShadow: '0 0 0 1px rgba(255,159,10,0.5), 0 0 24px rgba(255,159,10,0.2)' }
          : isSuccess
          ? { boxShadow: '0 0 0 1px rgba(52,211,153,0.3), 0 0 16px rgba(52,211,153,0.1)' }
          : { boxShadow: '0 0 0 1px rgba(248,113,113,0.3)' }
      }
    >
      <AnimatePresence mode="wait">
        {currentContent}
      </AnimatePresence>
    </motion.button>
  )
}
