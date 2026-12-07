import type { ReactNode } from "react"
import { BottomNav, SideNav } from "./nav"

/**
 * Signed-in layout: sidebar on desktop, bottom tabs on mobile.
 * Content is centred at phone width first (390px design target).
 */
export function AppShell({ children, campusName }: { children: ReactNode; campusName?: string }) {
  return (
    <div className="flex min-h-dvh">
      <SideNav campusName={campusName} />
      <div className="flex min-w-0 flex-1 flex-col">
        <main id="main" className="pt-safe mx-auto w-full max-w-2xl flex-1 px-4 pb-32 lg:pb-12">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
