'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Layers, Users, Send, Settings, Zap } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

const NAV_ITEMS = [
  { label: 'Generate',  href: '/dashboard/generate',  icon: Sparkles },
  { label: 'Sequences', href: '/dashboard/sequences', icon: Layers   },
  { label: 'Prospects', href: '/dashboard/prospects', icon: Users    },
  { label: 'Sent',      href: '/dashboard/sent',      icon: Send     },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, profile } = useAuth()
  const displayName = user?.email?.split('@')[0] ?? 'User'
  const planLabel = profile?.plan === 'pro' ? 'Pro plan' : 'Free plan'
  const avatarLetter = displayName.charAt(0).toUpperCase()

  return (
    <aside
      className="w-[220px] shrink-0 flex flex-col h-screen bg-surface border-r border-border-subtle overflow-hidden"
    >
      {/* Logo */}
      <div className="px-6 py-5 shrink-0">
        <span className="font-display text-text-primary text-lg leading-none tracking-tight">
          Reachly
        </span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 pt-2 px-3 overflow-y-auto">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href)
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    'relative flex items-center gap-3 px-3 py-2 rounded-md text-sm cursor-pointer no-underline transition-colors duration-150',
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
                  ].join(' ')}
                >
                  {/* Active background pill */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-pill"
                      className="absolute inset-0 bg-elevated rounded-md"
                      style={{ zIndex: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  {/* Icon + label */}
                  <span className="relative" style={{ zIndex: 1 }}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="relative" style={{ zIndex: 1 }}>
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="shrink-0 pb-0">
        {/* Divider */}
        <div className="mx-3 border-t border-border-subtle mb-1" />

        <div className="px-3 pb-2 space-y-0.5">
          {/* Settings */}
          <Link
            href="/dashboard/settings"
            className={[
              'relative flex items-center gap-3 px-3 py-2 rounded-md text-sm cursor-pointer no-underline transition-colors duration-150',
              pathname.startsWith('/dashboard/settings')
                ? 'text-text-primary'
                : 'text-text-secondary hover:text-text-primary',
            ].join(' ')}
          >
            {pathname.startsWith('/dashboard/settings') && (
              <motion.div
                layoutId="sidebar-pill"
                className="absolute inset-0 bg-elevated rounded-md"
                style={{ zIndex: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative" style={{ zIndex: 1 }}>
              <Settings className="w-4 h-4" />
            </span>
            <span className="relative" style={{ zIndex: 1 }}>Settings</span>
          </Link>

          {/* Upgrade to Pro */}
          <button
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm cursor-pointer text-accent bg-accent/5 hover:bg-accent/10 transition-colors duration-150"
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>Upgrade to Pro</span>
          </button>
        </div>

        {/* User section */}
        <div className="px-4 py-4 border-t border-border-subtle flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-8 h-8 rounded-full shrink-0 bg-gradient-amber flex items-center justify-center text-xs font-semibold text-void"
            aria-hidden="true"
          >
            {avatarLetter}
          </div>
          {/* Name + plan */}
          <div className="min-w-0">
            <p className="text-sm text-text-primary leading-none truncate">{displayName}</p>
            <p className="text-xs text-text-tertiary mt-1 leading-none">{planLabel}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
