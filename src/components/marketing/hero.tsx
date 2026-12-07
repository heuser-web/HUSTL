import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatCents } from "@/lib/money"

// Illustrative posts, not real people or real listings.
const BOARD = [
  { title: "Help me move a couch to an apartment off Virginia St", meta: "Moving · Argenta Hall · today", cents: 4000 },
  { title: "5 AM ride to the airport, one bag", meta: "Rides · Canada Hall · Fri 5:00 AM", cents: 2500 },
  {
    title: "Grab my food from the Student Union, I'm stuck in lab",
    meta: "Food run · Student Union",
    cents: 1000,
    asap: true,
  },
  {
    title: "CHEM 121 tutor before Thursday's exam",
    meta: "Tutoring · Knowledge Center · tonight",
    cents: 3000,
    suffix: "/hr",
  },
  { title: "Mini-fridge, works great, you carry it", meta: "Dorm & furniture · Nye Hall", cents: 4500 },
]

function Board() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:ml-auto">
      {/* a strip of tape holding the sheet up */}
      <div className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 rounded-[3px] bg-[#e4d8c2]/90 shadow-[0_1px_2px_rgb(26_23_18/0.08)]" />
      <div className="relative rotate-[0.6deg] rounded-[20px] bg-card px-5 pt-7 pb-4 shadow-[0_1px_0_rgb(26_23_18/0.04),0_24px_48px_-28px_rgb(26_23_18/0.35)] ring-1 ring-rule sm:px-7">
        <div className="flex items-baseline justify-between border-b border-ink pb-2.5">
          <p className="label-caps text-ink">Today on the board</p>
          <p className="label-caps text-muted-foreground">UNR</p>
        </div>
        <ul className="divide-y divide-rule">
          {BOARD.map((row, i) => (
            <li key={row.title} className="animate-rise py-3.5" style={{ animationDelay: `${150 + i * 90}ms` }}>
              <div className="flex items-baseline gap-2">
                <p className="min-w-0 font-serif text-[1.02rem] leading-snug font-medium tracking-[-0.01em] text-pretty text-ink">
                  {row.title}
                </p>
                <span className="leader hidden sm:block" />
                <p className="shrink-0 font-semibold text-pine tabular-nums">
                  {formatCents(row.cents)}
                  {row.suffix ? <span className="text-sm font-medium">{row.suffix}</span> : null}
                </p>
              </div>
              <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                {row.asap ? <span className="label-caps text-[0.65rem] text-ember">ASAP</span> : null}
                {row.meta}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="flex flex-col items-start">
          <p className="flex items-center gap-2 text-sm font-medium text-ink-2">
            <span aria-hidden className="size-2 rounded-full bg-ember" />
            University of Nevada, Reno · students only
          </p>
          <h1 className="font-display mt-6 text-[clamp(3.3rem,13.5vw,6.4rem)] text-ink">
            Your campus,
            <br />
            <em className="text-ember">on demand.</em>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-pretty text-ink-2">
            A hand with a couch. A 5 AM airport ride. A tutor the night before. A cheap mini-fridge. HUSTL is where
            students post what they need and other students get paid to do it.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/sign-in">
                Join with your .edu <ArrowRight />
              </Link>
            </Button>
            <Link
              href="/home"
              className="inline-flex h-11 items-center justify-center text-[0.95rem] font-medium text-ink underline decoration-rule-strong underline-offset-[6px] hover:decoration-ink"
            >
              Explore the demo
            </Link>
          </div>
          <dl className="mt-12 grid w-full max-w-[34rem] grid-cols-3 gap-4 border-t border-rule pt-5 text-sm">
            {[
              ["Verified", ".edu email only"],
              ["Local", "your campus, nobody else"],
              ["Protected", "paid when it's done"],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="mt-0.5 text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Board />
      </div>
    </section>
  )
}
