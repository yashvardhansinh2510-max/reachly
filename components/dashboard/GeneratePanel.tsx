'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { GenerateButton } from '@/components/dashboard/GenerateButton'
import { SPRING_SNAPPY } from '@/lib/animations'

type ToneOption = 'Direct' | 'Casual' | 'Executive' | 'Founder-to-Founder'

const TONE_OPTIONS: ToneOption[] = ['Direct', 'Casual', 'Executive', 'Founder-to-Founder']

type GeneratePanelProps = {
  onGenerate: () => void
  isLoading: boolean
  generationState: 'idle' | 'loading' | 'success' | 'error'
  onReset?: () => void
}

export function GeneratePanel({ onGenerate, isLoading, generationState, onReset }: GeneratePanelProps) {
  const [selectedTone, setSelectedTone] = useState<ToneOption>('Direct')

  return (
    <div className="flex flex-col gap-5 h-full">
      {/* LinkedIn URL input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary">LinkedIn Profile URL</label>
        <Input
          placeholder="https://linkedin.com/in/sarah-chen"
          autoFocus
        />
      </div>

      {/* Company domain input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary">Company Website</label>
        <Input
          placeholder="acmecorp.com"
        />
      </div>

      {/* Selling textarea */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary">What are you selling?</label>
        <Textarea
          placeholder="We help engineering teams ship 2x faster with AI-powered code review. Our customers see 40% fewer review cycles..."
          rows={4}
        />
      </div>

      {/* Tone segmented control */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary">Tone</label>
        <div className="flex flex-row bg-elevated rounded-md p-1">
          {TONE_OPTIONS.map((tone) => (
            <button
              key={tone}
              onClick={() => setSelectedTone(tone)}
              className="relative flex-1 text-center text-xs py-1.5 cursor-pointer"
            >
              {selectedTone === tone && (
                <motion.div
                  layoutId="tone-selector"
                  className="absolute inset-0 bg-surface rounded-sm z-0"
                  transition={SPRING_SNAPPY}
                />
              )}
              <span
                className={[
                  'relative z-10',
                  selectedTone === tone ? 'text-text-primary' : 'text-text-secondary',
                ].join(' ')}
              >
                {tone}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Generate button */}
      <GenerateButton
        state={generationState}
        onClick={onGenerate}
        onReset={onReset}
      />

      {/* Usage meter */}
      <div className="flex flex-col gap-1.5 mt-auto">
        <p className="text-text-secondary text-xs">3 of 10 free generations used</p>
        <div className="h-1 bg-elevated rounded-full">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '30%' }}
            transition={SPRING_SNAPPY}
          />
        </div>
      </div>
    </div>
  )
}
