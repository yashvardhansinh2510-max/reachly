'use client'

import { motion } from 'framer-motion'
import { mockProspects } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { staggerContainer, fadeInUp } from '@/lib/animations'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function getAvatarGradient(name: string): string {
  const initial = name.charAt(0).toUpperCase()
  const code = initial.charCodeAt(0)
  // Three gradient buckets based on initial character code modulo 3
  const bucket = code % 3
  if (bucket === 0) {
    return 'linear-gradient(135deg, #FF9F0A, #FF6B00)'
  } else if (bucket === 1) {
    return 'linear-gradient(135deg, #0A84FF, #0060CC)'
  } else {
    return 'linear-gradient(135deg, #30D158, #00A832)'
  }
}

function getInitials(name: string): string {
  const parts = name.split(' ')
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

export default function ProspectsPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {/* Page header */}
      <motion.div variants={fadeInUp} className="flex items-center justify-between">
        <h1 className="text-text-primary text-xl font-semibold">Prospects</h1>
        <Button variant="ghost" size="sm" disabled title="Coming soon">
          Import CSV +
        </Button>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={fadeInUp} className="mt-2 flex items-center gap-3 text-text-tertiary text-xs">
        <span>24 prospects tracked</span>
        <span className="text-border-subtle">·</span>
        <span>3 active sequences</span>
        <span className="text-border-subtle">·</span>
        <span>47% avg reply rate</span>
      </motion.div>

      {/* Prospect table */}
      <motion.div variants={fadeInUp} className="mt-6">
        <table className="w-full">
          <thead>
            <tr className="text-text-tertiary text-xs uppercase tracking-wider border-b border-border-subtle">
              <th className="text-left py-2 pr-4 font-medium w-8"></th>
              <th className="text-left py-2 pr-4 font-medium">Name</th>
              <th className="text-left py-2 pr-4 font-medium">Company</th>
              <th className="text-left py-2 pr-4 font-medium">Role</th>
              <th className="text-left py-2 pr-4 font-medium">Source</th>
              <th className="text-left py-2 pr-4 font-medium">Added</th>
              <th className="text-left py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockProspects.map((prospect) => (
              <motion.tr
                key={prospect.id}
                className="border-b border-border-subtle transition-colors duration-100"
                style={{ height: '48px' }}
                whileHover={{ backgroundColor: 'var(--color-elevated)' }}
              >
                {/* Avatar */}
                <td className="pr-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-void flex-shrink-0"
                    style={{ background: getAvatarGradient(prospect.name) }}
                  >
                    {getInitials(prospect.name)}
                  </div>
                </td>
                {/* Name */}
                <td className="pr-4">
                  <span className="text-text-primary text-sm">{prospect.name}</span>
                </td>
                {/* Company */}
                <td className="pr-4">
                  <span className="text-text-secondary text-sm">{prospect.company}</span>
                </td>
                {/* Role */}
                <td className="pr-4">
                  <span className="text-text-secondary text-sm">{prospect.role}</span>
                </td>
                {/* Source */}
                <td className="pr-4">
                  {prospect.source === 'LinkedIn' ? (
                    <Badge variant="default" size="sm">LinkedIn</Badge>
                  ) : (
                    <Badge variant="muted" size="sm">CSV</Badge>
                  )}
                </td>
                {/* Added */}
                <td className="pr-4">
                  <span className="text-text-tertiary text-xs">{formatDate(prospect.addedAt)}</span>
                </td>
                {/* Status */}
                <td>
                  {prospect.status === 'Active' && (
                    <Badge variant="amber" size="sm">Active</Badge>
                  )}
                  {prospect.status === 'Replied' && (
                    <Badge variant="success" size="sm">Replied</Badge>
                  )}
                  {prospect.status === 'Uncontacted' && (
                    <Badge variant="default" size="sm">Uncontacted</Badge>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  )
}
