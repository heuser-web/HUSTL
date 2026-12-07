const SAFEGUARDS = [
  { title: "Verified students", body: "Every account is tied to a .edu email at your school. No burner accounts." },
  { title: "Your campus only", body: "You only ever see people and posts from your own campus." },
  {
    title: "Money held until it's done",
    body: "Payment locks in when a job is accepted and is released when it's finished.",
  },
  {
    title: "Reviews both ways",
    body: "After every job, both sides rate each other. Reputation is earned, not bought.",
  },
  { title: "Report and block", body: "On every profile, post and message. A real person reviews every report." },
  { title: "Keep it on HUSTL", body: "Chat in the app, meet at busy campus spots, never hand out your number." },
]

export function Trust() {
  return (
    <section id="safety" className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label-caps text-muted-foreground">Trust & safety</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
            Everyone here goes to your school. <em className="text-ember">That&apos;s the point.</em>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink-2">
            Instagram stories and group chats don&apos;t check who you&apos;re meeting. HUSTL does, before anyone can
            post, accept or message.
          </p>
        </div>
        <div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {SAFEGUARDS.map((s) => (
              <div key={s.title} className="border-t border-rule py-6">
                <dt className="font-semibold text-ink">{s.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-2">{s.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-2xl bg-ember-soft px-5 py-4 text-sm leading-relaxed text-ember">
            <span className="font-semibold">Not on HUSTL:</span> doing someone&apos;s assignments or exams (tutoring is
            fine), alcohol, drugs, weapons, or anything illegal. Every post is checked before it goes live.
          </p>
        </div>
      </div>
    </section>
  )
}
