import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'default' | 'success' | 'amber' | 'destructive' | 'muted'
  size?: 'sm' | 'md'
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'default', size = 'sm', children, className }: BadgeProps) {
  const base = 'inline-flex items-center font-medium rounded-sm border'

  const variants = {
    default: 'bg-elevated border-border-subtle text-text-secondary',
    success: 'bg-success/10 border-success/20 text-success',
    amber: 'bg-accent/10 border-accent/25 text-accent',
    destructive: 'bg-destructive/10 border-destructive/20 text-destructive',
    muted: 'bg-transparent border-border-subtle text-text-tertiary',
  }

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
  }

  return (
    <span className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </span>
  )
}
