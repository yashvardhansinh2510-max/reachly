'use client'

import { motion } from 'framer-motion'
import { mockSentEmails } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { staggerContainer, fadeInUp } from '@/lib/animations'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function SentPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {/* Page header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-text-primary text-xl font-semibold">Sent</h1>
      </motion.div>

      {/* Sent table */}
      <motion.div variants={fadeInUp} className="mt-6">
        <table className="w-full">
          <thead>
            <tr className="text-text-tertiary text-xs uppercase tracking-wider border-b border-border-subtle">
              <th className="text-left py-2 pr-4 font-medium">Prospect</th>
              <th className="text-left py-2 pr-4 font-medium">Subject</th>
              <th className="text-left py-2 pr-4 font-medium">Sent</th>
              <th className="text-left py-2 pr-4 font-medium">Opened</th>
              <th className="text-left py-2 pr-4 font-medium">Clicked</th>
              <th className="text-left py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockSentEmails.map((email) => (
              <motion.tr
                key={email.id}
                className="border-b border-border-subtle transition-colors duration-100"
                style={{ height: '48px' }}
                whileHover={{ backgroundColor: 'var(--color-elevated)' }}
              >
                {/* Prospect */}
                <td className="pr-4">
                  <div>
                    <span className="text-text-primary text-sm">{email.prospectName}</span>
                    <span className="text-text-secondary text-xs"> · {email.company}</span>
                  </div>
                </td>
                {/* Subject */}
                <td className="pr-4 max-w-[200px]">
                  <span className="text-text-secondary text-sm truncate block max-w-[200px]">
                    {email.subject}
                  </span>
                </td>
                {/* Sent */}
                <td className="pr-4">
                  <span className="text-text-tertiary text-xs">{formatDate(email.sentAt)}</span>
                </td>
                {/* Opened */}
                <td className="pr-4">
                  {email.opened ? (
                    <Badge variant="success" size="sm">Yes</Badge>
                  ) : (
                    <Badge variant="muted" size="sm">No</Badge>
                  )}
                </td>
                {/* Clicked */}
                <td className="pr-4">
                  {email.clicked ? (
                    <Badge variant="success" size="sm">Yes</Badge>
                  ) : (
                    <Badge variant="muted" size="sm">No</Badge>
                  )}
                </td>
                {/* Status */}
                <td>
                  {email.status === 'sent' && (
                    <Badge variant="default" size="sm">Sent</Badge>
                  )}
                  {email.status === 'opened' && (
                    <Badge variant="success" size="sm">Opened</Badge>
                  )}
                  {email.status === 'clicked' && (
                    <Badge variant="amber" size="sm">Clicked</Badge>
                  )}
                  {email.status === 'replied' && (
                    <Badge variant="amber" size="sm">Replied ★</Badge>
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
