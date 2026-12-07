"use client"

import { useState } from "react"
import { toast } from "sonner"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { formatCents, quote } from "@/lib/money"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export function BookingPicker({
  availability,
  priceCents,
  feeBps,
  providerFirst,
}: {
  availability: string[][]
  priceCents: number
  feeBps: number
  providerFirst: string
}) {
  const [slot, setSlot] = useState<{ day: number; time: string } | null>(null)
  const [requested, setRequested] = useState(false)
  const q = quote(priceCents, { feeBps, minFeeCents: 0 })

  if (requested && slot) {
    return (
      <div className="rounded-2xl bg-pine-soft p-5">
        <p className="font-semibold text-pine">
          Request sent for {DAYS[slot.day]} at {slot.time}.
        </p>
        <p className="mt-1 text-sm text-ink-2">
          {providerFirst} usually answers within the hour. You only pay once they accept, and the money is held until
          the session happens.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Pick a time this week">
        {DAYS.map((d, day) => (
          <div key={d} className="flex flex-col gap-1.5">
            <p className="text-center text-xs font-semibold text-muted-foreground">{d}</p>
            {(availability[day] ?? []).length === 0 ? (
              <span className="grid h-11 place-items-center rounded-lg bg-sunk/60 text-xs text-muted-foreground">
                <span aria-hidden>–</span>
                <span className="sr-only">No times on {d}</span>
              </span>
            ) : (
              availability[day]!.map((time) => {
                const active = slot?.day === day && slot.time === time
                return (
                  <button
                    key={time}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${d} ${time}`}
                    onClick={() => setSlot({ day, time })}
                    className={cn(
                      "h-11 rounded-lg px-0.5 text-[11px] leading-tight font-semibold transition-colors",
                      active ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-rule hover:ring-ink",
                    )}
                  >
                    {time.replace(":00", "").replace(" ", " ")}
                  </button>
                )
              })
            )}
          </div>
        ))}
      </div>
      <Button
        size="lg"
        disabled={!slot}
        onClick={() => {
          setRequested(true)
          toast.success(`Booking request sent to ${providerFirst}.`)
        }}
      >
        {slot ? `Request ${DAYS[slot.day]} ${slot.time} · ${formatCents(q.totalCents)}` : "Pick a time"}
      </Button>
      <p className="text-xs text-muted-foreground">
        Includes the {formatCents(q.feeCents)} service fee. {providerFirst} keeps the full {formatCents(priceCents)}.
      </p>
    </div>
  )
}
