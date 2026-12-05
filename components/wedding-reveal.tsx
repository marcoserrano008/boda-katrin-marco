'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const revealEase = [0.22, 1, 0.36, 1] as const

type WeddingRevealProps = {
  as?: 'div' | 'li'
  children: ReactNode
  className?: string
  delay?: number
}

export function WeddingReveal({
  as = 'div',
  children,
  className,
  delay = 0,
}: WeddingRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const revealProps = {
    className,
    initial: prefersReducedMotion ? false : { opacity: 0, y: 18 },
    whileInView: prefersReducedMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: as === 'li' ? 0.35 : 0.16 },
    transition: {
      duration: 0.75,
      ease: revealEase,
      delay: prefersReducedMotion ? 0 : delay,
    },
  }

  if (as === 'li') {
    return <motion.li {...revealProps}>{children}</motion.li>
  }

  return <motion.div {...revealProps}>{children}</motion.div>
}
