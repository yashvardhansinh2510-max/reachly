'use client'

import { useState } from 'react'
import { GeneratePanel } from '@/components/dashboard/GeneratePanel'
import { OutputPanel } from '@/components/dashboard/OutputPanel'

type GenerationState = 'idle' | 'loading' | 'success' | 'error'

type GeneratedContent = {
  prospectName: string
  company: string
  researchSignals: string[]
  email: { subject: string; body: string }
  dm: { body: string }
  followUp: { subject: string; body: string }
}

export default function GeneratePage() {
  const [generationState, setGenerationState] = useState<GenerationState>('idle')
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    setGenerationState('loading')
    setError(null)
    setGeneratedContent(null)

    try {
      const res = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      })

      if (!res.ok || !res.body) {
        throw new Error(`API error: ${res.status}`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
      }

      const parsed: GeneratedContent = JSON.parse(accumulated)
      setGeneratedContent(parsed)
      setGenerationState('success')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Generation failed'
      setError(message)
      setGenerationState('error')
    }
  }

  const handleReset = () => {
    setGenerationState('idle')
    setGeneratedContent(null)
    setError(null)
  }

  return (
    <div className="flex gap-8 h-full">
      <div style={{ width: '42%', flexShrink: 0 }}>
        <GeneratePanel
          onGenerate={handleGenerate}
          isLoading={generationState === 'loading'}
          generationState={generationState}
          onReset={handleReset}
        />
      </div>
      <div style={{ flex: 1 }}>
        <OutputPanel generationState={generationState} />
      </div>
    </div>
  )
}
