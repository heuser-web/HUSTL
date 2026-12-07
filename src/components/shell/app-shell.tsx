import type { ReactNode } from "react"
import { BottomNav, SideNav } from "./nav"

/**
 * Signed-in layout: sidebar on desktop, bottom tabs on mobile.
 * Content is centred at phone width first (390px design target).
 */
export function AppShell({
  children,
  campusName,
  banner,
  unread = 0,
  wide = false,
}: {
  children: ReactNode
  campusName?: string
  banner?: ReactNode
  unread?: number
  wide?: boolean
}) {
  return (
    <div className="flex min-h-dvh">
      <SideNav campusName={campusName} unread={unread} />
      <div className="flex min-w-0 flex-1 flex-col">
        {banner}
        <main
          id="main"
          className={`pt-safe mx-auto w-full flex-1 px-4 pb-32 sm:px-6 lg:pb-16 ${wide ? "max-w-5xl" : "max-w-3xl"}`}
        >
          {children}
        </main>
      </div>
      <BottomNav unread={unread} />
    </div>
  )
}
