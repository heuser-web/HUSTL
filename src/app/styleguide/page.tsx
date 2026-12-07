import type { Metadata } from "next"
import type { ReactNode } from "react"
import { CategoryIcon } from "@/components/brand/category-icon"
import { Logo } from "@/components/brand/logo"
import { PricePill } from "@/components/brand/price-pill"
import { FeedCardSkeleton, ListRowSkeleton } from "@/components/brand/skeletons"
import { StatusPill } from "@/components/brand/status-pill"
import type { TaskCardData } from "@/components/brand/task-card"
import { UserAvatar } from "@/components/brand/user-avatar"
import { PostChooser } from "@/components/shell/post-chooser"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LISTING_CATEGORIES, SERVICE_CATEGORIES, TASK_CATEGORIES, TASK_STATUSES } from "@/lib/catalog"
import { FeedbackDemo, FormDemo, NavDemo, PopInDemo, StatesDemo, TabsDemo } from "./demos"

export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } }

const COLORS = [
  { name: "--paper", hex: "#F4EFE6", use: "Page background", swatch: "bg-paper" },
  { name: "--card", hex: "#FBF8F2", use: "Raised surfaces", swatch: "bg-card" },
  { name: "--sunk", hex: "#EAE3D6", use: "Chips, bands, hover", swatch: "bg-sunk" },
  { name: "--rule", hex: "#D9D1C3", use: "Hairlines", swatch: "bg-rule" },
  { name: "--ink", hex: "#1A1712", use: "Text, primary actions (15.6:1)", swatch: "bg-ink" },
  { name: "--ink-2", hex: "#3F3A33", use: "Body copy (9.8:1)", swatch: "bg-ink-2" },
  { name: "--muted", hex: "#655D52", use: "Secondary text (5.7:1)", swatch: "bg-[#655d52]" },
  { name: "--ember", hex: "#A8361F", use: "The one accent (5.7:1)", swatch: "bg-ember" },
  { name: "--ember-soft", hex: "#F6DDD3", use: "Urgent chips, notices", swatch: "bg-ember-soft" },
  { name: "--pine", hex: "#235140", use: "Money: prices, payouts (7.9:1)", swatch: "bg-pine" },
  { name: "--pine-soft", hex: "#DCE6DE", use: "Paid, success", swatch: "bg-pine-soft" },
  { name: "--warn", hex: "#8A5A00", use: "Needs your attention", swatch: "bg-warn" },
]

const SAMPLE_TASKS: TaskCardData[] = [
  {
    id: "sg-1",
    title: "Help me move a couch from Argenta to an apartment off Virginia St",
    category: "moving",
    priceCents: 4000,
    urgency: "today",
    place: "Argenta Hall",
    postedAgo: "4m ago",
    poster: { name: "Jordan Rivers", rating: 4.9, ratingCount: 23 },
  },
  {
    id: "sg-2",
    title: "Grab my food from the Student Union, stuck in lab",
    category: "food_runs",
    priceCents: 1000,
    urgency: "asap",
    place: "Student Union",
    postedAgo: "just now",
    status: "accepted",
    poster: { name: "Priya Shah", rating: 5, ratingCount: 8 },
  },
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-6 border-t border-rule py-12">
      <h2 id={`${id}-h`} className="font-display mb-8 text-4xl text-ink">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function StyleguidePage() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
      <header className="flex flex-col gap-4 py-12">
        <Logo size="xl" as="h1" />
        <p className="max-w-xl text-lg text-ink-2">
          The HUSTL design system: warm paper, ink type, one red accent and pine green for money. No neon, no glow.
        </p>
      </header>

      <Section id="color" title="Color">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COLORS.map((c) => (
            <li key={c.name} className="flex items-center gap-4 rounded-2xl bg-card p-3 ring-1 ring-rule">
              <span className={`size-14 shrink-0 rounded-xl ring-1 ring-rule-strong/60 ${c.swatch}`} />
              <span className="min-w-0">
                <code className="block text-sm font-semibold text-ink">{c.name}</code>
                <span className="block text-xs text-muted-foreground">
                  {c.hex} · {c.use}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" title="Type">
        <div className="flex flex-col gap-10">
          <div>
            <p className="label-caps mb-3 text-muted-foreground">Fraunces · display</p>
            <p className="font-display text-7xl text-ink">
              Your campus, <em className="text-ember">on demand.</em>
            </p>
            <p className="font-display mt-4 text-4xl text-ink">Whatever the week throws at you.</p>
          </div>
          <div className="grid gap-2">
            <p className="label-caps mb-1 text-muted-foreground">Inter · 400 / 500 / 600 / 700</p>
            <p className="text-lg font-normal text-ink">400 · Couch won&apos;t fit in the Uber? Post it.</p>
            <p className="text-lg font-medium text-ink">500 · Couch won&apos;t fit in the Uber? Post it.</p>
            <p className="text-lg font-semibold text-ink">600 · Couch won&apos;t fit in the Uber? Post it.</p>
            <p className="text-lg font-bold text-ink">700 · Couch won&apos;t fit in the Uber? Post it.</p>
            <p className="text-ink-2">Body copy sits in ink-2.</p>
            <p className="text-muted-foreground">Secondary text sits in muted.</p>
            <p className="label-caps text-ink">Small caps label</p>
          </div>
          <div>
            <p className="label-caps mb-3 text-muted-foreground">Anton · wordmark only</p>
            <Logo size="lg" />
          </div>
        </div>
      </Section>

      <Section id="shape" title="Shape">
        <div className="flex flex-wrap items-end gap-4 text-xs text-ink-2">
          <div className="grid size-28 place-items-center rounded-card bg-card ring-1 ring-rule">card 24px</div>
          <div className="grid size-28 place-items-center rounded-[20px] bg-card ring-1 ring-rule">sheet 20px</div>
          <div className="grid size-28 place-items-center rounded-xl bg-sunk">input 17px</div>
          <div className="grid h-11 place-items-center rounded-full bg-sunk px-6">pill · full</div>
          <div className="flex w-64 items-baseline gap-2 text-sm text-ink">
            Leader line <span className="leader" /> <span className="font-semibold text-pine">$40</span>
          </div>
        </div>
      </Section>

      <Section id="buttons" title="Buttons">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="ember">Ember</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Report</Button>
            <Button variant="link">Link</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg">Large · 56px</Button>
            <Button>Default · 44px</Button>
            <Button size="sm">Small · 44px touch / 36px mouse</Button>
            <PostChooser />
          </div>
          <p className="text-sm text-muted-foreground">
            The round + opens the post chooser. Every control keeps a 44px touch target.
          </p>
        </div>
      </Section>

      <Section id="forms" title="Forms">
        <FormDemo />
      </Section>

      <Section id="pills" title="Pills & badges">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <PricePill cents={4000} size="lg" />
            <PricePill cents={2500} />
            <PricePill cents={3000} suffix="/hr" />
            <PricePill cents={6000} suffix="+" size="sm" />
            <PricePill cents={4320} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {TASK_STATUSES.map((s) => (
              <StatusPill key={s.key} status={s.key} />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Verified</Badge>
            <Badge variant="pine">Top Rated</Badge>
            <Badge variant="ember">Fast Responder</Badge>
            <Badge variant="outline">New Hustler</Badge>
          </div>
        </div>
      </Section>

      <Section id="icons" title="Categories">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Tasks", list: TASK_CATEGORIES, kind: "task" as const },
            { title: "Services", list: SERVICE_CATEGORIES, kind: "service" as const },
            { title: "Market", list: LISTING_CATEGORIES, kind: "listing" as const },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="label-caps mb-3 text-muted-foreground">{group.title}</h3>
              <ul className="divide-y divide-rule border-y border-rule">
                {group.list.map((c) => (
                  <li key={c.key} className="flex items-center gap-3 py-2.5">
                    <span className="grid size-9 place-items-center rounded-xl bg-sunk text-ink">
                      <CategoryIcon category={c.key} kind={group.kind} className="size-4" />
                    </span>
                    <span className="text-sm font-medium text-ink">{c.label}</span>
                    <span className="ml-auto truncate text-xs text-muted-foreground">{c.blurb}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="avatars" title="Avatars">
        <div className="flex flex-wrap items-center gap-3">
          {["Jordan Rivers", "Priya Shah", "Marcus Tran", "Ava Lopez", "Sam Okafor", "Lee Kim"].map((n, i) => (
            <UserAvatar key={n} name={n} size={[56, 48, 44, 40, 36, 32][i]} />
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Placeholder avatars are generated, never photos of real people.
        </p>
      </Section>

      <Section id="cards" title="Cards & motion">
        <PopInDemo tasks={SAMPLE_TASKS} />
      </Section>

      <Section id="tabs" title="Tabs">
        <TabsDemo />
      </Section>

      <Section id="loading" title="Loading">
        <div className="grid gap-4 md:grid-cols-2">
          <FeedCardSkeleton />
          <div className="rounded-card bg-card px-5 py-2 ring-1 ring-rule">
            <ListRowSkeleton />
            <ListRowSkeleton />
            <ListRowSkeleton />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Skeletons, never spinners.</p>
      </Section>

      <Section id="states" title="Empty & error">
        <StatesDemo />
      </Section>

      <Section id="feedback" title="Feedback">
        <FeedbackDemo />
      </Section>

      <Section id="nav" title="Navigation">
        <NavDemo />
      </Section>
    </main>
  )
}
