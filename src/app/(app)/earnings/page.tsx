import type { Metadata } from "next"
import { Landmark } from "lucide-react"
import { cn } from "cn"
import { formatCents, sumCents } from "@/lib/money"
import { EARNINGS } from "@/demo/data"
import { PayoutButton } from "./payout-button"

export const metadata: Metadata = { title: "Earnings" }

const STATUS = {
  pending: { label: "Pending", className: "bg-warn-soft text-warn" },
  available: { label: "Available", className: "bg-pine-soft text-pine" },
  paid_out: { label: "Paid out", className: "bg-sunk text-ink-2" },
} as const

export default function EarningsPage() {
  const total = (status: keyof typeof STATUS) =>
    sumCents(EARNINGS.filter((e) => e.status === status).map((e) => e.amountCents))
  const pending = total("pending")
  const available = total("available")
  const paidOut = total("paid_out")

  return (
    <div className="flex flex-col gap-8 pt-6 lg:pt-10">
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">Earnings</h1>
        <p className="mt-2 text-ink-2">You keep 100% of your price. Buyers pay the service fee.</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-card bg-card p-6 ring-1 ring-rule">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="mt-2 text-3xl font-semibold text-ink tabular-nums">
            {formatCents(pending, { cents: "always" })}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Held until the buyer confirms, or 48h after you finish</p>
        </div>
        <div className="rounded-card bg-pine p-6 text-paper">
          <p className="text-sm text-paper/80">Available</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{formatCents(available, { cents: "always" })}</p>
          <p className="mt-1 text-xs text-paper/80">Ready to pay out to your bank</p>
        </div>
        <div className="rounded-card bg-card p-6 ring-1 ring-rule">
          <p className="text-sm text-muted-foreground">Paid out</p>
          <p className="mt-2 text-3xl font-semibold text-ink tabular-nums">
            {formatCents(paidOut, { cents: "always" })}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">This semester</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-card bg-card p-6 ring-1 ring-rule sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-sunk">
            <Landmark aria-hidden className="size-5" />
          </span>
          <div>
            <p className="font-semibold text-ink">Bank account ••4021</p>
            <p className="text-sm text-muted-foreground">Payouts through Stripe · verified</p>
          </div>
        </div>
        <PayoutButton label={`Pay out ${formatCents(available)}`} />
      </div>

      <section>
        <h2 className="label-caps mb-4 text-muted-foreground">History</h2>
        <ul className="divide-y divide-rule border-y border-rule">
          {EARNINGS.map((e) => (
            <li key={e.id} className="flex items-center gap-4 py-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{e.label}</p>
                <p className="text-sm text-muted-foreground">
                  {e.detail} · {e.date}
                </p>
              </div>
              <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", STATUS[e.status].className)}>
                {STATUS[e.status].label}
              </span>
              <span
                className={cn(
                  "w-24 text-right font-semibold tabular-nums",
                  e.status === "paid_out" ? "text-ink-2" : "text-pine",
                )}
              >
                {e.status === "paid_out" ? "" : "+"}
                {formatCents(e.amountCents, { cents: "always" })}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
