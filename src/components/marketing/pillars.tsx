import { Photo } from "@/components/brand/photo"
import { formatCents } from "@/lib/money"
import type { PhotoKey } from "@/demo/photos"

const PILLARS = [
  {
    kicker: "Need a hand",
    title: "Tasks",
    photo: "task-boxes-room" as PhotoKey,
    body: "Short gigs, right now. Moves, rides, errands, food runs.",
    items: [
      { label: "Help moving a couch", cents: 4000 },
      { label: "5 AM airport ride", cents: 2500 },
      { label: "Printer emergency", cents: 1500 },
      { label: "Move-out deep clean", cents: 5000 },
    ],
  },
  {
    kicker: "Have a skill",
    title: "Services",
    photo: "service-barber-shop" as PhotoKey,
    body: "Student pros with real reviews. Cuts, tutoring, photos, design.",
    items: [
      { label: "Fresh cut before formal", cents: 2000 },
      { label: "CHEM 121 tutoring", cents: 3000, suffix: "/hr" },
      { label: "Grad photos", cents: 6000, suffix: "+" },
      { label: "Resume review", cents: 1500 },
    ],
  },
  {
    kicker: "Selling stuff",
    title: "Market",
    photo: "listing-mini-fridge" as PhotoKey,
    body: "Used stuff from down the hall. No shipping, meet on campus.",
    items: [
      { label: "Mini-fridge", cents: 4500 },
      { label: "CHEM 121 textbook", cents: 3500 },
      { label: '27" monitor', cents: 6000 },
      { label: "Game-day tickets", cents: 3000 },
    ],
  },
]

export function Pillars() {
  return (
    <section className="border-t border-rule bg-sunk/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="label-caps text-muted-foreground">One app, three ways to use it</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
            Whatever the week throws at you.
          </h2>
        </div>
        <div className="mt-14 grid divide-y divide-rule-strong border-y border-rule-strong lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PILLARS.map((p) => (
            <article key={p.title} className="py-9 lg:px-9 lg:first:pl-0 lg:last:pr-0">
              <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-2xl bg-sunk ring-1 ring-rule">
                <Photo photo={p.photo} alt="" fill sizes="(min-width: 1024px) 340px, 100vw" />
              </div>
              <p className="text-sm font-medium text-ember">{p.kicker}</p>
              <h3 className="font-display mt-2 text-5xl text-ink">{p.title}</h3>
              <p className="mt-3 text-ink-2">{p.body}</p>
              <ul className="mt-7 flex flex-col gap-3">
                {p.items.map((item) => (
                  <li key={item.label} className="flex items-baseline gap-2 text-[0.95rem]">
                    <span className="text-ink">{item.label}</span>
                    <span aria-hidden className="leader" />
                    <span className="font-semibold text-pine tabular-nums">
                      {formatCents(item.cents)}
                      {item.suffix ?? ""}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
