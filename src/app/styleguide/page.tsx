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
  { name: "--bg", hex: "#0B0B0F", use: "App background", swatch: "bg-bg ring-1 ring-line-strong" },
  { name: "--surface", hex: "#1C1C24", use: "Cards", swatch: "bg-surface" },
  { name: "--surface-2", hex: "#24242E", use: "Inputs, chips", swatch: "bg-surface-2" },
  { name: "--lime", hex: "#C8FF2E", use: "Primary actions, prices, logo", swatch: "bg-lime" },
  { name: "--purple", hex: "#7B5CFF", use: "Accent fills, the “need help” side", swatch: "bg-purple" },
  { name: "--purple-deep", hex: "#6A48FF", use: "Purple buttons (white text 4.8:1)", swatch: "bg-purple-deep" },
  { name: "--purple-text", hex: "#A48FFF", use: "Small purple text (6.4:1)", swatch: "bg-purple-text" },
  { name: "--text", hex: "#F5F5F0", use: "Primary text", swatch: "bg-text" },
  { name: "--muted", hex: "#9A9AA6", use: "Secondary text (6.1:1 on surface)", swatch: "bg-[#9A9AA6]" },
  { name: "--navy", hex: "#10204A", use: "Occasional accent block", swatch: "bg-navy" },
  { name: "--danger", hex: "#FF5C5C", use: "Errors, destructive", swatch: "bg-danger" },
  { name: "--warning", hex: "#FFB84D", use: "Needs attention", swatch: "bg-warning" },
]

const SAMPLE_TASKS: TaskCardData[] = [
  {
    id: "sg-1",
    title: "help me move a couch from Argenta to an apt off Virginia St",
    category: "moving",
    priceCents: 4000,
    urgency: "today",
    place: "Argenta Hall",
    postedAgo: "4m ago",
    poster: { name: "Jordan Rivers", rating: 4.9, ratingCount: 23 },
  },
  {
    id: "sg-2",
    title: "grab my food from the Student Union, stuck in lab",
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
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-6 border-t border-line py-10">
      <h2 id={`${id}-h`} className="mb-6 font-display text-4xl text-text">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function StyleguidePage() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
      <header className="flex flex-col gap-3 py-10">
        <Logo size="xl" as="h1" />
        <p className="text-lg text-muted-foreground">design system · every token and component, in one place.</p>
      </header>

      <Section id="color" title="color">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COLORS.map((c) => (
            <li key={c.name} className="flex items-center gap-4 rounded-3xl bg-surface p-3 ring-1 ring-line">
              <span className={`size-14 shrink-0 rounded-2xl ring-1 ring-line-strong ${c.swatch}`} />
              <span className="min-w-0">
                <code className="block text-sm font-semibold">{c.name}</code>
                <span className="block text-xs text-muted-foreground">
                  {c.hex} · {c.use}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" title="type">
        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-2 text-xs font-semibold text-muted-foreground">Anton · display, all caps, tight</p>
            <p className="font-display text-7xl">your campus.</p>
            <p className="font-display text-5xl text-lime">on demand.</p>
            <p className="font-display text-3xl">post → match → done</p>
          </div>
          <div className="grid gap-2">
            <p className="mb-1 text-xs font-semibold text-muted-foreground">Inter · 400 / 500 / 600 / 700 / 900</p>
            <p className="text-lg font-normal">400 · couch won&apos;t fit in the uber? post it.</p>
            <p className="text-lg font-medium">500 · couch won&apos;t fit in the uber? post it.</p>
            <p className="text-lg font-semibold">600 · couch won&apos;t fit in the uber? post it.</p>
            <p className="text-lg font-bold">700 · couch won&apos;t fit in the uber? post it.</p>
            <p className="text-lg font-black">900 · couch won&apos;t fit in the uber? post it.</p>
            <p className="text-muted-foreground">muted · secondary text sits here.</p>
          </div>
        </div>
      </Section>

      <Section id="shape" title="shape">
        <div className="flex flex-wrap items-end gap-4">
          <div className="grid size-28 place-items-center rounded-card bg-surface text-xs ring-1 ring-line">
            card 26px
          </div>
          <div className="grid size-28 place-items-center rounded-3xl bg-surface text-xs ring-1 ring-line">3xl</div>
          <div className="grid size-28 place-items-center rounded-2xl bg-surface-2 text-xs">input 2xl</div>
          <div className="grid h-11 place-items-center rounded-full bg-surface-2 px-6 text-xs">pill · full</div>
        </div>
      </Section>

      <Section id="buttons" title="buttons">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="purple">Purple</Button>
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

      <Section id="forms" title="forms">
        <FormDemo />
      </Section>

      <Section id="pills" title="pills & badges">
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
            <Badge>.edu Verified</Badge>
            <Badge variant="purple">Top Rated</Badge>
            <Badge variant="secondary">Fast Responder</Badge>
            <Badge variant="outline">New Hustler</Badge>
          </div>
        </div>
      </Section>

      <Section id="icons" title="categories">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Tasks", list: TASK_CATEGORIES, kind: "task" as const },
            { title: "Services", list: SERVICE_CATEGORIES, kind: "service" as const },
            { title: "Market", list: LISTING_CATEGORIES, kind: "listing" as const },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-sm font-bold text-muted-foreground">{group.title}</h3>
              <ul className="flex flex-col gap-2">
                {group.list.map((c) => (
                  <li key={c.key} className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 ring-1 ring-line">
                    <span className="grid size-9 place-items-center rounded-xl bg-surface-2">
                      <CategoryIcon category={c.key} kind={group.kind} className="size-4 text-lime" />
                    </span>
                    <span className="text-sm font-semibold">{c.label}</span>
                    <span className="ml-auto truncate text-xs text-muted-foreground">{c.blurb}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="avatars" title="avatars">
        <div className="flex flex-wrap items-center gap-3">
          {["Jordan Rivers", "Priya Shah", "Marcus Tran", "Ava Lopez", "Sam Okafor", "Lee Kim"].map((n, i) => (
            <UserAvatar key={n} name={n} size={[56, 48, 44, 40, 36, 32][i]} />
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Placeholder avatars are generated, never photos of real people.
        </p>
      </Section>

      <Section id="cards" title="cards & motion">
        <PopInDemo tasks={SAMPLE_TASKS} />
      </Section>

      <Section id="tabs" title="tabs">
        <TabsDemo />
      </Section>

      <Section id="loading" title="loading">
        <div className="grid gap-4 md:grid-cols-2">
          <FeedCardSkeleton />
          <div className="rounded-card bg-surface px-5 py-2 ring-1 ring-line">
            <ListRowSkeleton />
            <ListRowSkeleton />
            <ListRowSkeleton />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Skeletons, never spinners.</p>
      </Section>

      <Section id="states" title="empty & error">
        <StatesDemo />
      </Section>

      <Section id="feedback" title="feedback">
        <FeedbackDemo />
      </Section>

      <Section id="nav" title="navigation">
        <NavDemo />
      </Section>
    </main>
  )
}
