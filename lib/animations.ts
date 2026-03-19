import type { Transition, Variants } from 'framer-motion'

// ── Spring presets ──────────────────────────────────────────
export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 40,
}

export const SPRING_SLOW: Transition = {
  type: 'spring',
  stiffness: 150,
  damping: 25,
}

// ── Easing curves ───────────────────────────────────────────
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const

// ── Page entrance: staggered children cascade ───────────────
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

// ── Fade + rise: used for page entrance children ────────────
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.3 },
  },
}

// ── Word reveal: clip-path per word in hero headline ─────────
// Wrap each word in: <span style={{overflow:'hidden'}}><motion.span variants={wordReveal}>word</motion.span></span>
export const wordReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  show: {
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
}

// ── Scale in: badge, modal entrance ─────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
}

// ── Modal entrance ───────────────────────────────────────────
export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: SPRING_SMOOTH,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.15 },
  },
}

// ── Slide in from right: output panel ───────────────────────
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: {
    opacity: 1,
    x: 0,
    transition: SPRING_SMOOTH,
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: { duration: 0.2 },
  },
}

// ── Card hover: used on interactive cards ───────────────────
export const cardHover = {
  rest: { scale: 1, transition: SPRING_SNAPPY },
  hover: { scale: 1.01, transition: SPRING_SNAPPY },
}

// ── Button press ─────────────────────────────────────────────
export const buttonTap = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: SPRING_SNAPPY,
}

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const

export const fadeUp = {
  initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
}
