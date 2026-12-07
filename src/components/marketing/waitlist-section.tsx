import { WaitlistForm } from "./waitlist-form"

export function WaitlistSection() {
  return (
    <section id="waitlist" className="scroll-mt-20 px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[linear-gradient(135deg,var(--purple-deep),#3a1fb8)] p-7 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-[clamp(2.8rem,9vw,5.5rem)] text-white">
              not at UNR?
              <br />
              <span className="text-lime">bring HUSTL to you.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/85">
              drop your email and school. we open new campuses where students ask the loudest.
            </p>
          </div>
          <div className="rounded-card bg-bg/90 p-6 ring-1 ring-white/10 sm:p-8">
            <WaitlistForm />
          </div>
        </div>
      </div>
    </section>
  )
}
