import type { Metadata } from "next"
import Link from "next/link"
import { BadgeDollarSign, CalendarCheck, Handshake, MessageCircle, Star, Tag } from "lucide-react"
import { cn } from "cn"
import { NOTIFICATIONS } from "@/demo/data"

export const metadata: Metadata = { title: "Notifications" }

const ICON = {
  message: MessageCircle,
  offer: Tag,
  accepted: Handshake,
  booking: CalendarCheck,
  payment: BadgeDollarSign,
  review: Star,
}

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-6 pt-6 lg:pt-10">
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">Notifications</h1>
        <p className="mt-2 text-ink-2">Messages, offers, bookings, payments and reviews. Also sent as push alerts.</p>
      </header>
      <ul className="divide-y divide-rule overflow-hidden rounded-card bg-card ring-1 ring-rule">
        {NOTIFICATIONS.map((n) => {
          const Icon = ICON[n.kind]
          return (
            <li key={n.id}>
              <Link href={n.href} className="flex gap-4 px-5 py-4 transition-colors hover:bg-sunk/50">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-2xl",
                    n.kind === "payment"
                      ? "bg-pine-soft text-pine"
                      : n.unread
                        ? "bg-ember-soft text-ember"
                        : "bg-sunk text-ink",
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className={cn("text-ink", n.unread ? "font-semibold" : "font-medium")}>{n.title}</p>
                    <span className="shrink-0 text-xs text-muted-foreground">{n.at}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-ink-2">{n.body}</p>
                </div>
                {n.unread ? (
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-ember">
                    <span className="sr-only">Unread</span>
                  </span>
                ) : null}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
