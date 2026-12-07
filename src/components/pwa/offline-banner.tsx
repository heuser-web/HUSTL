"use client"

import { WifiOff } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useOffline } from "next/offline"

/** Shown while offline. Next retries navigations and Server Actions on reconnect. */
export function OfflineBanner() {
  const offline = useOffline()
  return (
    <AnimatePresence>
      {offline ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 34 }}
          className="fixed inset-x-0 top-0 z-[60] mx-auto mt-[calc(env(safe-area-inset-top)+0.5rem)] flex w-fit items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm font-semibold shadow-lg ring-1 ring-line-strong"
        >
          <WifiOff aria-hidden className="size-4 text-warning" />
          you&apos;re offline. we&apos;ll pick up where you left off.
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
