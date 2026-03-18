'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'w-full bg-surface border border-border-subtle rounded-sm px-3 py-2',
          'text-sm text-text-secondary placeholder:text-text-tertiary',
          'transition-all duration-200 resize-none',
          'focus:border-accent focus:shadow-glow-sm focus:outline-none',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'
export { Textarea }
