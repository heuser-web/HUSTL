import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DEFAULT_FEE_BPS, formatBps, formatCents, quote } from "@/lib/money"

const EXAMPLE = quote(4000, { feeBps: DEFAULT_FEE_BPS, minFeeCents: 0 })
const BADGES = ["Verified", "Top Rated", "Fast Responder", "New Hustler"]

function Line({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline gap-2 py-2">
      <span className={strong ? "font-semibold text-ink" : "text-ink-2"}>{label}</span>
      <span aria-hidden className="leader" />
      <span className={strong ? "text-lg font-semibold text-pine tabular-nums" : "text-ink tabular-nums"}>{value}</span>
    </div>
  )
}

export function Earners() {
  return (
    <section id="earn" className="scroll-mt-20 border-t border-rule bg-sunk/60">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
        <div>
          <p className="label-caps text-muted-foreground">For people who want to earn</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
            Keep every dollar of <em className="text-ember">your</em> price.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink-2">
            Barbers, tutors, photographers, people with a truck. Set your price and keep all of it. The{" "}
            {formatBps(DEFAULT_FEE_BPS)} service fee is added on top for the buyer, never taken out of yours.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Build a reputation with badges:{" "}
            {BADGES.map((b, i) => (
              <span key={b}>
                <span className="font-medium text-ink">{b}</span>
                {i < BADGES.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <Button asChild size="lg" className="mt-9">
            <Link href="/sign-in">
              Start earning <ArrowRight />
            </Link>
          </Button>
        </div>

        <figure className="mx-auto w-full max-w-md rounded-[20px] bg-card p-6 shadow-[0_24px_48px_-30px_rgb(26_23_18/0.35)] ring-1 ring-rule sm:p-8">
          <figcaption className="flex items-baseline justify-between border-b border-ink pb-3">
            <span className="label-caps text-ink">Receipt</span>
            <span className="text-xs text-muted-foreground">example task</span>
          </figcaption>
          <p className="mt-4 font-serif text-lg font-medium text-ink">Couch move, Argenta Hall to Virginia St</p>
          <div className="mt-3">
            <Line label="Your price" value={formatCents(EXAMPLE.amountCents, { cents: "always" })} />
            <Line
              label={`Service fee (${formatBps(DEFAULT_FEE_BPS)}, paid by poster)`}
              value={formatCents(EXAMPLE.feeCents, { cents: "always" })}
            />
            <Line label="Poster pays" value={formatCents(EXAMPLE.totalCents, { cents: "always" })} />
            <div className="my-2 border-t border-dashed border-rule-strong" />
            <Line label="You get" value={formatCents(EXAMPLE.payoutCents, { cents: "always" })} strong />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Paid out through Stripe once the poster confirms, or automatically 48 hours after you mark it done.
          </p>
        </figure>
      </div>
    </section>
  )
}
