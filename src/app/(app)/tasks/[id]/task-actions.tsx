"use client"

import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"
import { MessageCircle, Star } from "lucide-react"
import { cn } from "cn"
import { SuccessBurst } from "@/components/brand/success-burst"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatCents, isValidPrice, parseDollars } from "@/lib/money"

type Mode = "open" | "mine-in-progress" | "accepted-by-other"

export function TaskActions({
  mode,
  priceCents,
  posterFirst,
  taskerFirst,
  chatHref,
}: {
  mode: Mode
  priceCents: number
  posterFirst: string
  taskerFirst?: string
  chatHref: string
}) {
  const [state, setState] = useState<"idle" | "accepted" | "released" | "reviewed">("idle")
  const [offer, setOffer] = useState("")
  const [offerOpen, setOfferOpen] = useState(false)
  const [stars, setStars] = useState(5)
  const offerCents = parseDollars(offer)
  const offerValid = offerCents !== null && isValidPrice(offerCents)

  if (mode === "accepted-by-other") {
    return (
      <p className="rounded-2xl bg-sunk p-4 text-sm text-ink-2">
        {taskerFirst} already locked this one in. Similar tasks show up in your feed all the time.
      </p>
    )
  }

  if (mode === "open") {
    if (state === "accepted") {
      return (
        <div className="flex flex-col gap-4 rounded-2xl bg-pine-soft p-5">
          <p className="font-semibold text-pine">You&apos;re locked in.</p>
          <p className="text-sm text-ink-2">
            {posterFirst} has 30 minutes to pay. The money is held by HUSTL and released to you when the job is done.
          </p>
          <Button asChild variant="outline" className="w-fit">
            <Link href={chatHref}>
              <MessageCircle /> Message {posterFirst}
            </Link>
          </Button>
        </div>
      )
    }
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          className="flex-1"
          onClick={() => {
            setState("accepted")
            toast.success(`Accepted. We let ${posterFirst} know.`)
          }}
        >
          Accept for {formatCents(priceCents)}
        </Button>
        <Dialog open={offerOpen} onOpenChange={setOfferOpen}>
          <DialogTrigger asChild>
            <Button size="lg" variant="outline" className="flex-1">
              Offer a different price
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card sm:rounded-[24px]">
            <DialogHeader>
              <DialogTitle className="font-display text-3xl">Make an offer</DialogTitle>
              <DialogDescription>
                {posterFirst} asked for {formatCents(priceCents)}. Suggest what you think is fair.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label htmlFor="offer-amount">Your price</Label>
              <Input
                id="offer-amount"
                inputMode="decimal"
                placeholder="$45"
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
                aria-invalid={offer && !offerValid ? true : undefined}
              />
              {offer && !offerValid ? (
                <p className="text-sm text-danger">Enter an amount between $1 and $2,500.</p>
              ) : null}
            </div>
            <DialogFooter>
              <Button
                disabled={!offerValid}
                onClick={() => {
                  setOfferOpen(false)
                  toast.success(`Offer of ${formatCents(offerCents ?? 0)} sent to ${posterFirst}.`)
                }}
              >
                Send offer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // The poster's view of their own in-progress task.
  if (state === "released" || state === "reviewed") {
    return (
      <div className="rounded-card bg-card ring-1 ring-rule">
        <SuccessBurst
          show
          title="Payment released"
          body={`${formatCents(priceCents)} is on its way to ${taskerFirst}. Thanks for keeping it on HUSTL.`}
        />
        {state === "released" ? (
          <div className="flex flex-col items-center gap-3 border-t border-rule p-5">
            <p className="text-sm font-semibold text-ink">How did {taskerFirst} do?</p>
            <div role="radiogroup" aria-label="Rating" className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={stars === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => setStars(n)}
                  className="grid size-11 place-items-center rounded-full hover:bg-sunk"
                >
                  <Star className={cn("size-6", n <= stars ? "fill-ink text-ink" : "text-rule-strong")} />
                </button>
              ))}
            </div>
            <Button
              onClick={() => {
                setState("reviewed")
                toast.success("Review posted. It shows once you've both reviewed, or after 7 days.")
              }}
            >
              Post review
            </Button>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="rounded-2xl bg-warn-soft p-4 text-sm text-warn">
        When {taskerFirst} marks it done you have 48 hours to confirm. After that the payment releases automatically.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" className="flex-1" onClick={() => setState("released")}>
          It&apos;s done, release {formatCents(priceCents)}
        </Button>
        <Button asChild size="lg" variant="outline" className="flex-1">
          <Link href={chatHref}>
            <MessageCircle /> Message {taskerFirst}
          </Link>
        </Button>
      </div>
    </div>
  )
}
