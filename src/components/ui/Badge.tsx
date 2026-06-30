'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'orange' | 'navy' | 'chrome'
  pulse?: boolean
  className?: string
}

export function Badge({ children, variant = 'navy', pulse = false, className }: BadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className={clsx(
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-medium tracking-[0.06em] uppercase border',
        variant === 'orange' && 'bg-am-orange/10 border-am-orange/30 text-am-orange',
        variant === 'navy' && 'bg-am-navy/20 border-am-border-h text-am-chrome',
        variant === 'chrome' && 'bg-am-surface border-am-border text-am-muted',
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-am-orange opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-am-orange" />
        </span>
      )}
      {children}
    </motion.span>
  )
}
