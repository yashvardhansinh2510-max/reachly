'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { SPRING_SNAPPY } from '@/lib/animations'

interface CardProps {
  glow?: boolean
  hoverable?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ glow, hoverable, className, children, onClick }, ref) => {
    const base = 'bg-surface border rounded-md'
    const borderClass = glow ? 'border-accent/30' : 'border-border-subtle'

    return (
      <motion.div
        ref={ref}
        className={cn(base, borderClass, className)}
        whileHover={
          hoverable
            ? {
                scale: 1.01,
                borderColor: 'rgba(255,255,255,0.12)',
              }
            : undefined
        }
        transition={SPRING_SNAPPY}
        style={
          glow
            ? {
                boxShadow: '0 0 0 1px rgba(255,159,10,0.2), 0 0 32px rgba(255,159,10,0.08)',
              }
            : undefined
        }
        onClick={onClick}
      >
        {children}
      </motion.div>
    )
  }
)
Card.displayName = 'Card'
export { Card }
