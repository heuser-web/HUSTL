"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"

/**
 * Spring pop-in for new cards. Motion's global `reducedMotion="user"` setting
 * (see Providers) turns the transform off for people who ask for less motion.
 */
export function PopIn({
  children,
  index = 0,
  className,
}: {
  children: ReactNode
  /** Position in a list; staggers the entrance a little. */
  index?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 32, delay: Math.min(index, 8) * 0.04 }}
    >
      {children}
    </motion.div>
  )
}
