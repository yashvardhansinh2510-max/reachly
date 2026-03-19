'use client'

import { motion } from 'framer-motion'
import { mockSequences } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SPRING_SNAPPY, staggerContainer, fadeInUp } from '@/lib/animations'

export default function SequencesPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {/* Page header */}
      <motion.div variants={fadeInUp} className="flex items-center justify-between">
        <h1 className="text-text-primary text-xl font-semibold">Sequences</h1>
        <Button variant="primary" size="sm" disabled>
          New sequence +
        </Button>
      </motion.div>

      {/* Sequence grid */}
      <motion.div
        variants={fadeInUp}
        className="mt-6 grid grid-cols-2 gap-4"
      >
        {mockSequences.map((seq) => (
          <motion.div
            key={seq.id}
            whileHover={{ y: -2 }}
            transition={SPRING_SNAPPY}
            className="bg-surface border border-border-subtle rounded-lg p-5"
          >
            <p className="text-text-primary text-sm font-semibold">{seq.name}</p>
            <p className="text-text-secondary text-xs mt-1">
              {seq.steps} steps · {seq.prospectCount} prospects
            </p>
            <div className="mt-3">
              {seq.status === 'active' && (
                <Badge variant="amber" size="sm">Active</Badge>
              )}
              {seq.status === 'paused' && (
                <Badge variant="muted" size="sm">Paused</Badge>
              )}
              {seq.status === 'draft' && (
                <Badge variant="default" size="sm">Draft</Badge>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/*
        Empty state (for reference — render when mockSequences.length === 0):
        <div className="mt-6 bg-surface border border-border-subtle rounded-lg p-10 flex flex-col items-center justify-center text-center gap-3">
          <p className="text-text-primary text-sm font-semibold">No sequences yet</p>
          <p className="text-text-tertiary text-xs max-w-xs">
            Create your first sequence to start automating outreach across multiple touchpoints.
          </p>
          <Button variant="primary" size="sm" disabled>New sequence +</Button>
        </div>
      */}
    </motion.div>
  )
}
