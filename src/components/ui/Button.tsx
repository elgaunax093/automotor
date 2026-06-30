'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
}

export function Button({ children, variant = 'primary', size = 'md', href, onClick, className }: ButtonProps) {
  const base = clsx(
    'inline-flex items-center justify-center gap-2 font-sans font-medium rounded-xl transition-all duration-200 cursor-pointer',
    size === 'sm' && 'px-5 py-2.5 text-[14px]',
    size === 'md' && 'px-7 py-3.5 text-[15px]',
    size === 'lg' && 'px-9 py-4 text-[16px]',
    variant === 'primary' && [
      'bg-am-orange text-white border border-am-orange',
      'hover:bg-am-orange-h hover:border-am-orange-h hover:shadow-[0_0_30px_rgba(232,91,16,0.4)]',
    ],
    variant === 'ghost' && [
      'bg-transparent text-am-text border border-am-border',
      'hover:bg-am-surface hover:border-am-border-h',
    ],
    variant === 'outline' && [
      'bg-transparent text-am-orange border border-am-orange/50',
      'hover:bg-am-orange/10 hover:border-am-orange',
    ],
    className
  )

  const el = (
    <motion.button
      className={base}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
    >
      {children}
    </motion.button>
  )

  if (href) {
    return <a href={href}>{el}</a>
  }
  return el
}
