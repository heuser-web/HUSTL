const STEPS = [
  {
    title: "Post it",
    body: "Say what you need in plain English. We turn it into a clean post and suggest a fair price based on similar jobs.",
  },
  {
    title: "Get matched",
    body: "Verified students on your campus see it. They accept, or offer a different price. You chat in the app, no numbers swapped.",
  },
  {
    title: "Done",
    body: "They finish, you confirm, the money moves. Then you both leave a review, so the next person knows who's good.",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div>
          <p className="label-caps text-muted-foreground">How it works</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
            From “who has a truck?” to <em className="text-ember">done.</em>
          </h2>
          <p className="mt-5 max-w-sm text-ink-2">No group chats, no buried Instagram stories, no strangers.</p>
        </div>
        <ol className="divide-y divide-rule border-y border-rule">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 py-7 sm:grid-cols-[4.5rem_1fr]">
              <span aria-hidden className="font-display text-5xl text-ember sm:text-6xl">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-ink-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
