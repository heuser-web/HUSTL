"use client"

import { useMemo } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Check } from "lucide-react"

const COLORS = ["var(--lime)", "var(--purple)", "var(--text)", "#4dd8ff"]

/**
 * The "task completed" / "payment released" moment: a springy checkmark and a
 * burst of confetti. With reduced motion it is just the checkmark and text.
 */
export function SuccessBurst({ show, title, body }: { show: boolean; title: string; body?: string }) {
  const reduce = useReducedMotion()
  const pieces = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2 + (i % 3) * 0.2
        const distance = 90 + ((i * 37) % 70)
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 20,
          rotate: ((i * 47) % 360) - 180,
          color: COLORS[i % COLORS.length],
          wide: i % 2 === 0,
        }
      }),
    [],
  )

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          role="status"
          aria-live="polite"
          className="relative flex flex-col items-center gap-4 py-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="relative grid place-items-center">
            {!reduce &&
              pieces.map((p) => (
                <motion.span
                  key={p.id}
                  aria-hidden
                  className="absolute rounded-[2px]"
                  style={{ background: p.color, width: p.wide ? 10 : 6, height: p.wide ? 6 : 10 }}
                  initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
                  animate={{ x: p.x, y: p.y + 60, opacity: 0, rotate: p.rotate, scale: 1 }}
                  transition={{ duration: 1.1, ease: [0.2, 0.7, 0.3, 1] }}
                />
              ))}
            <motion.div
              className="grid size-20 place-items-center rounded-full bg-lime text-bg shadow-[0_0_60px_-10px_var(--lime)]"
              initial={{ scale: 0.3, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
            >
              <Check aria-hidden className="size-10" strokeWidth={3.5} />
            </motion.div>
          </div>
          <p className="font-display text-4xl text-text">{title}</p>
          {body ? <p className="max-w-xs text-sm text-muted-foreground">{body}</p> : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
