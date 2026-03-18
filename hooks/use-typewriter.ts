'use client'

import { useState, useEffect, useRef } from 'react'

interface UseTypewriterOptions {
  charDelay?: number  // ms per character, default 8
}

interface UseTypewriterReturn {
  displayed: string
  isDone: boolean
}

export function useTypewriter(
  text: string,
  { charDelay = 8 }: UseTypewriterOptions = {}
): UseTypewriterReturn {
  const [displayed, setDisplayed] = useState('')
  const [isDone, setIsDone] = useState(false)
  const frameRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(0)
  const indexRef = useRef<number>(0)

  useEffect(() => {
    // Reset when text changes
    setDisplayed('')
    setIsDone(false)
    indexRef.current = 0
    lastTimeRef.current = 0

    if (!text) {
      setIsDone(true)
      return
    }

    const animate = (timestamp: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = timestamp
      }

      const elapsed = timestamp - lastTimeRef.current

      if (elapsed >= charDelay) {
        const charsToAdd = Math.floor(elapsed / charDelay)
        const nextIndex = Math.min(indexRef.current + charsToAdd, text.length)

        if (nextIndex > indexRef.current) {
          indexRef.current = nextIndex
          setDisplayed(text.slice(0, nextIndex))
          lastTimeRef.current = timestamp
        }

        if (nextIndex >= text.length) {
          setIsDone(true)
          return
        }
      }

      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [text, charDelay])

  return { displayed, isDone }
}
