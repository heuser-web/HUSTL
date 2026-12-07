"use client"

import type { ReactNode } from "react"
import { MotionConfig } from "motion/react"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { OfflineBanner } from "@/components/pwa/offline-banner"
import { ServiceWorkerRegistration } from "@/components/pwa/sw-register"

export function Providers({ children }: { children: ReactNode }) {
  return (
    // reducedMotion="user": every Motion animation respects prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={300}>
        {children}
        <OfflineBanner />
        <Toaster position="top-center" />
        <ServiceWorkerRegistration />
      </TooltipProvider>
    </MotionConfig>
  )
}
