"use client"

import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"
import { MessageCircle } from "lucide-react"
import { cn } from "cn"
import { SuccessBurst } from "@/components/brand/success-burst"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatCents, isValidPrice, parseDollars, quote } from "@/lib/money"

export function ListingActions({
  priceCents,
  feeBps,
  cash,
  sellerFirst,
  isMine,
  sold,
}: {
  priceCents: number
  feeBps: number
  cash: boolean
  sellerFirst: string
  isMine: boolean
  sold: boolean
}) {
  const [pay, setPay] = useState<"app" | "cash">("app")
  const [offer, setOffer] = useState("")
  const [state, setState] = useState<"idle" | "bought" | "offered">("idle")
  const q = quote(priceCents, { feeBps, minFeeCents: 0 })
  const offerCents = parseDollars(offer)
  const offerValid = offerCents !== null && isValidPrice(offerCents)

  if (sold) return <p className="rounded-2xl bg-sunk p-4 text-sm text-ink-2">This one&apos;s been sold.</p>

  if (isMine) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-ink-2">This is your listing. Noah offered $40, you can answer in your inbox.</p>
        <div className="flex gap-3">
          <Button asChild className="flex-1">
            <Link href="/inbox/noah-fridge">View offer</Link>
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => toast.success("Marked as sold. It's off the feed.")}
          >
            Mark as sold
          </Button>
        </div>
      </div>
    )
  }

  if (state === "bought") {
    return (
      <SuccessBurst
        show
        title="It's yours"
        body={
          pay === "app"
            ? `${formatCents(q.totalCents)} is held until you confirm pickup. Chat with ${sellerFirst} to set a time.`
            : `You'll pay ${sellerFirst} ${formatCents(priceCents)} in cash at the meetup. Chat to set a time.`
        }
      />
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {cash ? (
        <div role="radiogroup" aria-label="How you'll pay" className="grid grid-cols-2 gap-2">
          {(
            [
              ["app", "Pay in app", "Protected"],
              ["cash", "Cash at meetup", "No fee"],
            ] as const
          ).map(([key, label, hint]) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={pay === key}
              onClick={() => setPay(key)}
              className={cn(
                "flex min-h-14 flex-col items-start justify-center rounded-xl px-4 py-2 text-left ring-1 transition",
                pay === key ? "bg-ink text-paper ring-ink" : "bg-card text-ink ring-rule hover:ring-rule-strong",
              )}
            >
              <span className="text-sm font-semibold">{label}</span>
              <span className={cn("text-xs", pay === key ? "text-paper/80" : "text-muted-foreground")}>{hint}</span>
            </button>
          ))}
        </div>
      ) : null}
      <Button size="lg" onClick={() => setState("bought")}>
        Buy now · {formatCents(pay === "app" ? q.totalCents : priceCents)}
      </Button>
      {pay === "app" ? (
        <p className="-mt-2 text-xs text-muted-foreground">
          Includes the {formatCents(q.feeCents)} service fee. Held until you confirm pickup.
        </p>
      ) : null}

      <div className="flex flex-col gap-2 border-t border-rule pt-5">
        <Label htmlFor="listing-offer">Or make an offer</Label>
        <div className="flex gap-2">
          <Input
            id="listing-offer"
            inputMode="decimal"
            placeholder={formatCents(Math.round((priceCents * 0.85) / 100) * 100)}
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
          />
          <Button
            variant="outline"
            disabled={!offerValid || state === "offered"}
            onClick={() => {
              setState("offered")
              toast.success(`Offer of ${formatCents(offerCents ?? 0)} sent to ${sellerFirst}.`)
            }}
          >
            {state === "offered" ? "Sent" : "Send"}
          </Button>
        </div>
      </div>
      <Button asChild variant="ghost" className="w-fit">
        <Link href="/inbox">
          <MessageCircle /> Ask {sellerFirst} a question
        </Link>
      </Button>
    </div>
  )
}
