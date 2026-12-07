import { cn } from "cn"
import { CategoryIcon } from "@/components/brand/category-icon"
import { PricePill } from "@/components/brand/price-pill"

const PILLARS = [
  {
    key: "tasks",
    kicker: "need help?",
    title: "tasks",
    body: "short gigs, right now. moves, rides, errands, food runs.",
    tone: "purple" as const,
    kind: "task" as const,
    examples: [
      { label: "help moving a couch", cents: 4000, cat: "moving" },
      { label: "5 AM airport ride", cents: 2500, cat: "rides" },
      { label: "printer emergency", cents: 1500, cat: "tech_help" },
    ],
  },
  {
    key: "services",
    kicker: "got skills?",
    title: "services",
    body: "student pros with real reviews. cuts, tutoring, photos, design.",
    tone: "lime" as const,
    kind: "service" as const,
    examples: [
      { label: "fresh cut before formal", cents: 2000, cat: "hair_beauty" },
      { label: "CHEM 121 tutor", cents: 3000, cat: "tutoring", suffix: "/hr" },
      { label: "grad pics", cents: 6000, cat: "photography", suffix: "+" },
    ],
  },
  {
    key: "market",
    kicker: "on a budget?",
    title: "market",
    body: "used stuff from people down the hall. no shipping, meet on campus.",
    tone: "lime" as const,
    kind: "listing" as const,
    examples: [
      { label: "mini-fridge", cents: 4500, cat: "dorm_furniture" },
      { label: "CHEM 121 textbook", cents: 3500, cat: "textbooks" },
      { label: '27" monitor', cents: 6000, cat: "electronics" },
    ],
  },
]

export function Pillars() {
  return (
    <section className="bg-surface/40 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-[clamp(3rem,10vw,6rem)]">
          one app. <span className="text-lime">three hustles.</span>
        </h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <article
              key={p.key}
              className={cn(
                "flex flex-col gap-5 rounded-card p-7 ring-1",
                p.tone === "purple" ? "bg-purple-deep/25 ring-purple/50" : "bg-surface ring-line",
              )}
            >
              <p className={cn("text-sm font-bold", p.tone === "purple" ? "text-purple-text" : "text-lime")}>
                {p.kicker}
              </p>
              <h3 className="-mt-2 font-display text-6xl">{p.title}</h3>
              <p className="text-muted-foreground">{p.body}</p>
              <ul className="mt-auto flex flex-col gap-2">
                {p.examples.map((e) => (
                  <li key={e.label} className="flex items-center gap-3 rounded-2xl bg-bg/60 p-3 ring-1 ring-line">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-2">
                      <CategoryIcon category={e.cat} kind={p.kind} className="size-4 text-lime" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{e.label}</span>
                    <PricePill cents={e.cents} suffix={"suffix" in e ? e.suffix : undefined} size="sm" />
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
