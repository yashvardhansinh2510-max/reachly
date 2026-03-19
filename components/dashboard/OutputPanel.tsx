'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Tabs } from '@/components/ui/tabs'
import { useTypewriter } from '@/hooks/use-typewriter'
import { mockGeneratedEmail, mockProspectCard } from '@/lib/mock-data'
import { SPRING_SMOOTH } from '@/lib/animations'

type OutputPanelProps = {
  generationState: 'idle' | 'loading' | 'success' | 'error'
}

const OUTPUT_TABS = [
  { id: 'email', label: 'Email' },
  { id: 'linkedin', label: 'LinkedIn DM' },
  { id: 'followup', label: 'Follow-up' },
]

function IdleState() {
  return (
    <div className="h-full bg-surface border border-border-subtle rounded-lg flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-center px-8">
        {/* Abstract geometric SVG mark */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Two overlapping rounded rectangles */}
          <rect
            x="4"
            y="10"
            width="28"
            height="22"
            rx="5"
            fill="#FF9F0A"
            opacity="0.15"
          />
          <rect
            x="16"
            y="16"
            width="28"
            height="22"
            rx="5"
            fill="#FF9F0A"
            opacity="0.15"
          />
          {/* Inner accent line */}
          <rect
            x="8"
            y="20"
            width="16"
            height="2"
            rx="1"
            fill="#FF9F0A"
            opacity="0.3"
          />
          <rect
            x="8"
            y="25"
            width="10"
            height="2"
            rx="1"
            fill="#FF9F0A"
            opacity="0.2"
          />
        </svg>
        <p className="text-text-tertiary text-sm">Your personalized outreach will appear here</p>
        <p className="text-text-tertiary text-xs mt-1">Fill in the details on the left and click Generate.</p>
      </div>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="h-full bg-surface border border-border-subtle rounded-lg flex flex-col gap-4 p-6">
      <p className="text-text-tertiary text-sm">Researching...</p>
      <div className="flex flex-col gap-3">
        {/* Skeleton lines */}
        <div className="skeleton h-3 rounded-sm" style={{ width: '60%' }} />
        <div className="skeleton h-3 rounded-sm" style={{ width: '80%' }} />
        {/* Skeleton block */}
        <div className="skeleton h-32 rounded-sm w-full mt-2" />
        <div className="skeleton h-3 rounded-sm" style={{ width: '70%' }} />
        <div className="skeleton h-3 rounded-sm" style={{ width: '50%' }} />
        <div className="skeleton h-3 rounded-sm" style={{ width: '65%' }} />
      </div>
    </div>
  )
}

function EmailContent() {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('email')
  const { displayed, isDone } = useTypewriter(mockGeneratedEmail.body, { charDelay: 8 })

  const handleCopy = () => {
    navigator.clipboard.writeText(mockGeneratedEmail.body)
    setCopied(true)
  }

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Prospect card */}
      <div className="bg-elevated rounded-md p-4 flex items-start gap-3 shrink-0">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-warm flex items-center justify-center shrink-0"
        >
          <span className="text-void text-sm font-semibold">SC</span>
        </div>

        {/* Name + role + signals */}
        <div className="flex-1 min-w-0">
          <p className="text-text-primary text-sm font-semibold">{mockProspectCard.name}</p>
          <p className="text-text-secondary text-xs">
            {mockProspectCard.role} · {mockProspectCard.company}
          </p>
          {/* Research signals */}
          <div className="flex flex-wrap gap-2 mt-2">
            {mockProspectCard.signals.map((signal) => (
              <Badge key={signal} variant="amber" size="sm">
                {signal}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={OUTPUT_TABS}
        defaultTab="email"
        onChange={setActiveTab}
      />

      {/* Content area — grows to fill remaining space */}
      <div className="flex-1 min-h-0 flex flex-col">
        {activeTab === 'email' && (
          <div className="bg-void rounded-md p-4 border border-border-subtle flex-1 overflow-y-auto">
            <p className="text-text-secondary text-xs mb-3">
              Subject: {mockGeneratedEmail.subject}
            </p>
            <div
              contentEditable={isDone}
              suppressContentEditableWarning
              className="outline-none focus:ring-1 focus:ring-accent/30 rounded px-1 -mx-1"
            >
              <pre className="whitespace-pre-wrap font-mono text-sm text-text-primary leading-relaxed">
                {displayed}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'linkedin' && (
          <div className="bg-void rounded-md p-4 border border-border-subtle flex-1 overflow-y-auto">
            <pre className="whitespace-pre-wrap font-mono text-sm text-text-tertiary leading-relaxed">
              LinkedIn DM variant coming soon.
            </pre>
          </div>
        )}

        {activeTab === 'followup' && (
          <div className="bg-void rounded-md p-4 border border-border-subtle flex-1 overflow-y-auto">
            <pre className="whitespace-pre-wrap font-mono text-sm text-text-tertiary leading-relaxed">
              Follow-up variant coming soon.
            </pre>
          </div>
        )}
      </div>

      {/* Action row */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border-subtle shrink-0">
        <span className="text-text-tertiary text-xs">Edit directly in the panel above</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors duration-150 px-2 py-1 rounded hover:bg-elevated cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-success" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  )
}

export function OutputPanel({ generationState }: OutputPanelProps) {
  if (generationState === 'idle') {
    return <IdleState />
  }

  if (generationState === 'loading') {
    return <LoadingState />
  }

  if (generationState === 'success') {
    return (
      <motion.div
        className="h-full"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SPRING_SMOOTH}
      >
        <EmailContent />
      </motion.div>
    )
  }

  // error state — reuse idle for now
  return <IdleState />
}
