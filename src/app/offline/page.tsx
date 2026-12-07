import type { Metadata } from "next"
import { WifiOff } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { RetryButton } from "./retry-button"

export const metadata: Metadata = { title: "Offline", robots: { index: false } }

/** Cached by the service worker and shown when a page can't load offline. */
export default function OfflinePage() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="flex max-w-sm flex-col items-center gap-5">
        <Logo size="lg" />
        <div className="grid size-16 place-items-center rounded-full bg-surface text-warning ring-1 ring-line">
          <WifiOff aria-hidden className="size-7" />
        </div>
        <h1 className="font-display text-5xl">no signal</h1>
        <p className="text-muted-foreground">
          you&apos;re offline. your chats and gigs are safe. reconnect and we&apos;ll pick right back up.
        </p>
        <RetryButton />
      </div>
    </main>
  )
}
