import { MessageCircle, PenLine, PartyPopper } from "lucide-react"

const STEPS = [
  {
    n: "01",
    title: "post",
    body: "say what you need in plain english. we turn it into a clean post with a fair price.",
    icon: PenLine,
  },
  {
    n: "02",
    title: "match",
    body: "verified students on your campus see it, offer a price or tap accept. chat right in the app.",
    icon: MessageCircle,
  },
  {
    n: "03",
    title: "done",
    body: "they finish, you confirm, money moves. both of you leave a review. that's it.",
    icon: PartyPopper,
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-[clamp(3rem,10vw,6rem)]">
          post <span className="text-lime">→</span> match <span className="text-lime">→</span> done
        </h2>
        <p className="mt-4 max-w-lg text-lg text-muted-foreground">
          from &quot;who has a truck&quot; to &quot;done&quot; without a single group chat.
        </p>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="relative overflow-hidden rounded-card bg-surface p-7 ring-1 ring-line">
              <span aria-hidden className="absolute -top-3 -right-1 font-display text-[7rem] text-surface-3">
                {s.n}
              </span>
              <div className="relative flex flex-col gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-lime text-bg">
                  <s.icon aria-hidden className="size-6" />
                </span>
                <h3 className="font-display text-4xl">{s.title}</h3>
                <p className="text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
