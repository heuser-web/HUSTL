import { WaitlistForm } from "./waitlist-form"

export function WaitlistSection() {
  return (
    <section id="waitlist" className="scroll-mt-20 border-t border-rule bg-sunk/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
        <div>
          <p className="label-caps text-muted-foreground">Not at UNR?</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
            Bring HUSTL to <em className="text-ember">your</em> campus.
          </h2>
          <p className="mt-7 max-w-md leading-relaxed text-ink-2">
            Leave your email and school. We open new campuses where students ask the loudest, and we&apos;ll email you
            once, when it&apos;s live.
          </p>
        </div>
        <div className="rounded-[20px] bg-card p-6 ring-1 ring-rule sm:p-8">
          <WaitlistForm />
        </div>
      </div>
    </section>
  )
}
