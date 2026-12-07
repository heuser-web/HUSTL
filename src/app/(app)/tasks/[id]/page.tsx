import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check, Clock, MapPin, ShieldCheck } from "lucide-react"
import { cn } from "cn"
import { CategoryIcon } from "@/components/brand/category-icon"
import { Photo } from "@/components/brand/photo"
import { PricePill } from "@/components/brand/price-pill"
import { StatusPill } from "@/components/brand/status-pill"
import { BackLink, PersonCard, ReportLink, Section } from "@/components/demo/detail"
import { TASK_CATEGORIES, URGENCIES, labelFor } from "@/lib/catalog"
import { formatBps, formatCents, quote } from "@/lib/money"
import { CAMPUS, CONVERSATIONS, TASKS, task as findTask, user } from "@/demo/data"
import { TaskActions } from "./task-actions"

export function generateStaticParams() {
  return TASKS.map((t) => ({ id: t.id }))
}

export async function generateMetadata({ params }: PageProps<"/tasks/[id]">): Promise<Metadata> {
  const { id } = await params
  return { title: findTask(id)?.title ?? "Task" }
}

const LIFECYCLE = [
  { key: "open", label: "Posted" },
  { key: "accepted", label: "Locked in" },
  { key: "in_progress", label: "On it" },
  { key: "completed", label: "Marked done" },
  { key: "paid", label: "Paid" },
  { key: "reviewed", label: "Reviewed" },
] as const

export default async function TaskPage({ params }: PageProps<"/tasks/[id]">) {
  const { id } = await params
  const t = findTask(id)
  if (!t) notFound()

  const poster = user(t.posterId)
  const isMine = t.posterId === "me"
  const q = quote(t.priceCents, { feeBps: CAMPUS.feeBps, minFeeCents: 0 })
  const step = LIFECYCLE.findIndex((s) => s.key === t.status)
  const chat = CONVERSATIONS.find((c) => c.subject.id === t.id)
  const mode = isMine ? "mine-in-progress" : t.status === "open" ? "open" : "accepted-by-other"

  return (
    <article className="flex flex-col gap-8 pt-4 lg:pt-8">
      <BackLink href="/home" label="Back to the feed" />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="flex flex-col gap-8">
          {t.photo ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-sunk ring-1 ring-rule">
              <Photo photo={t.photo} alt="" fill eager sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
          ) : null}

          <header className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-sunk px-3 text-ink">
                <CategoryIcon category={t.category} className="size-3.5" />
                {labelFor(TASK_CATEGORIES, t.category)}
              </span>
              <span
                className={cn(
                  "inline-flex h-7 items-center gap-1.5 rounded-full px-3",
                  t.urgency === "asap" ? "bg-ember-soft text-ember" : "bg-sunk text-ink",
                )}
              >
                <Clock aria-hidden className="size-3.5" />
                {labelFor(URGENCIES, t.urgency)}
              </span>
              <StatusPill status={t.status} />
            </div>
            <h1 className="font-display text-4xl text-balance text-ink sm:text-[2.75rem]">{t.title}</h1>
            <p className="text-sm text-muted-foreground">
              Posted {t.postedAgo} · {t.offers} {t.offers === 1 ? "offer" : "offers"}
            </p>
          </header>

          <Section title="Details">
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">When</dt>
                <dd className="mt-1 font-medium text-ink">{t.when}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Where</dt>
                <dd className="mt-1 font-medium text-ink">
                  <MapPin aria-hidden className="mr-1.5 inline size-4 align-[-3px] text-ember" />
                  {t.place}
                  {t.dropoff ? <span className="text-ink-2"> to {t.dropoff}</span> : null}
                </dd>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {t.distance} from your spot. Exact addresses are shared in chat after someone accepts.
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-prose leading-relaxed text-ink-2">{t.description}</p>
          </Section>

          <Section title="Progress">
            <ol className="grid grid-cols-3 gap-y-5 sm:grid-cols-6">
              {LIFECYCLE.map((s, i) => {
                const done = i < step
                const current = i === step
                return (
                  <li key={s.key} className="flex flex-col items-start gap-2">
                    <span className="flex w-full items-center">
                      <span
                        className={cn(
                          "grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                          done && "bg-pine text-paper",
                          current && "bg-ink text-paper ring-4 ring-ink/10",
                          !done && !current && "bg-sunk text-muted-foreground",
                        )}
                      >
                        {done ? <Check aria-hidden className="size-4" /> : i + 1}
                      </span>
                      <span aria-hidden className={cn("h-px flex-1", i < step ? "bg-pine" : "bg-rule")} />
                    </span>
                    <span className={cn("text-xs font-medium", current ? "text-ink" : "text-muted-foreground")}>
                      {s.label}
                      {current ? <span className="sr-only"> (current step)</span> : null}
                    </span>
                  </li>
                )
              })}
            </ol>
          </Section>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
          <div className="flex flex-col gap-5 rounded-card bg-card p-6 ring-1 ring-rule">
            <div className="flex items-baseline justify-between">
              <p className="label-caps text-muted-foreground">{isMine ? "You're paying" : "You'd earn"}</p>
              <PricePill cents={isMine ? q.totalCents : q.payoutCents} size="lg" />
            </div>
            <div className="flex flex-col gap-2 border-t border-rule pt-4 text-sm">
              <div className="flex items-baseline gap-2">
                <span className="text-ink-2">Task price</span>
                <span aria-hidden className="leader" />
                <span className="text-ink tabular-nums">{formatCents(q.amountCents, { cents: "always" })}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-ink-2">Service fee ({formatBps(CAMPUS.feeBps)}, paid by poster)</span>
                <span aria-hidden className="leader" />
                <span className="text-ink tabular-nums">{formatCents(q.feeCents, { cents: "always" })}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-ink">{isMine ? "Held until you confirm" : "Tasker gets"}</span>
                <span aria-hidden className="leader" />
                <span className="font-semibold text-pine tabular-nums">
                  {formatCents(isMine ? q.totalCents : q.payoutCents, { cents: "always" })}
                </span>
              </div>
            </div>
            <TaskActions
              mode={mode}
              priceCents={t.priceCents}
              posterFirst={poster.name.split(" ")[0]!}
              taskerFirst={t.taskerId ? user(t.taskerId).name.split(" ")[0] : undefined}
              chatHref={chat ? `/inbox/${chat.id}` : "/inbox"}
            />
          </div>

          <PersonCard
            userId={isMine && t.taskerId ? t.taskerId : t.posterId}
            role={isMine ? "Your tasker" : "Posted by"}
          />

          {t.category === "rides" || t.category === "moving" ? (
            <p className="flex gap-3 rounded-2xl bg-sunk p-4 text-sm text-ink-2">
              <ShieldCheck aria-hidden className="size-5 shrink-0 text-pine" />
              Meet somewhere public on campus first, and share your trip with a friend. Keep all payment in the app.
            </p>
          ) : null}
          <ReportLink what="task" />
        </aside>
      </div>
    </article>
  )
}
