import Link from "next/link"
import { ArrowRight, BadgeCheck, Flame, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const BADGES = [
  { icon: BadgeCheck, label: ".edu Verified" },
  { icon: Star, label: "Top Rated" },
  { icon: Zap, label: "Fast Responder" },
  { icon: Flame, label: "New Hustler" },
]

export function Earners() {
  return (
    <section id="earn" className="scroll-mt-20 bg-surface/40 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold text-lime">for earners</p>
          <h2 className="mt-2 font-display text-[clamp(3rem,10vw,6rem)]">
            your skills.
            <br />
            your price.
            <br />
            <span className="text-lime">your cash.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            barbers, tutors, photographers, people with a truck. set your price and keep all of it. the service fee is
            paid by the buyer, never taken from you.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {BADGES.map((b) => (
              <li
                key={b.label}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3.5 text-sm font-semibold ring-1 ring-line-strong"
              >
                <b.icon aria-hidden className="size-4 text-lime" />
                {b.label}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <Link href="/sign-in">
              start earning <ArrowRight />
            </Link>
          </Button>
        </div>

        <div aria-hidden className="relative">
          <div className="rounded-card bg-surface p-6 ring-1 ring-line sm:p-8">
            <p className="text-sm font-semibold text-muted-foreground">you keep</p>
            <p className="font-display text-[clamp(6rem,24vw,11rem)] text-lime">100%</p>
            <p className="mt-3 text-muted-foreground">of your listed price. every time.</p>
            <div className="mt-8 grid grid-cols-3 gap-2">
              {[
                ["pending", "$85"],
                ["available", "$240"],
                ["paid out", "$1,120"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-surface-2 p-3.5">
                  <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                  <p className="mt-1 text-xl font-bold tabular-nums">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
