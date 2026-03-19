'use client'
import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'

export function MagneticButton({
  children,
  className = '',
  onClick,
  type,
  disabled,
  ...props
}: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  [key: string]: any
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useSpring(0, { stiffness: 400, damping: 25 })
  const y = useSpring(0, { stiffness: 400, damping: 25 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={className}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  )
}
