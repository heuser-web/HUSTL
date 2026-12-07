import Link from "next/link"
import { Clock, MapPin, Star } from "lucide-react"
import { cn } from "cn"
import { TASK_CATEGORIES, URGENCIES, labelFor, type TaskCategory, type TaskStatus, type Urgency } from "@/lib/catalog"
import type { PhotoKey } from "@/demo/photos"
import { CategoryIcon } from "./category-icon"
import { Photo } from "./photo"
import { PricePill } from "./price-pill"
import { StatusPill } from "./status-pill"
import { UserAvatar } from "./user-avatar"

export interface TaskCardData {
  id: string
  title: string
  category: TaskCategory
  priceCents: number
  urgency: Urgency
  /** Public, approximate location: a landmark or area. Never an address. */
  place: string
  postedAgo: string
  status?: TaskStatus
  poster: { name: string; avatarUrl?: string | null; rating?: number | null; ratingCount?: number }
  photo?: PhotoKey
  /** e.g. "0.3 mi" from your home spot */
  distance?: string
}

export function TaskCard({ task, href, className }: { task: TaskCardData; href?: string; className?: string }) {
  const urgent = task.urgency === "asap"
  const body = (
    <article
      className={cn(
        "group relative flex flex-col gap-4 rounded-card bg-card p-5 ring-1 ring-rule transition-[box-shadow,transform] duration-200",
        href && "hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-18px_rgb(26_23_18/0.35)] hover:ring-rule-strong",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <UserAvatar name={task.poster.name} src={task.poster.avatarUrl} size={40} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{task.poster.name}</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              {task.poster.rating ? (
                <>
                  <Star aria-hidden className="size-3 fill-ink text-ink" />
                  <span className="font-medium text-ink">{task.poster.rating.toFixed(1)}</span>
                  <span>({task.poster.ratingCount ?? 0})</span>
                  <span aria-hidden>·</span>
                </>
              ) : null}
              <span>{task.postedAgo}</span>
            </p>
          </div>
        </div>
        <PricePill cents={task.priceCents} />
      </header>

      <div className="flex items-start gap-4">
        <h3 className="min-w-0 flex-1 font-serif text-[1.3rem] leading-snug font-medium tracking-[-0.015em] text-balance text-ink">
          {task.title}
        </h3>
        {task.photo ? (
          <div className="relative size-[76px] shrink-0 overflow-hidden rounded-2xl bg-sunk ring-1 ring-rule">
            <Photo photo={task.photo} alt="" fill sizes="76px" />
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-sunk px-3 text-ink">
          <CategoryIcon category={task.category} className="size-3.5" />
          {labelFor(TASK_CATEGORIES, task.category)}
        </span>
        <span
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-full px-3",
            urgent ? "bg-ember-soft text-ember" : "bg-sunk text-ink",
          )}
        >
          <Clock aria-hidden className="size-3.5" />
          {labelFor(URGENCIES, task.urgency)}
        </span>
        <span className="inline-flex h-7 min-w-0 items-center gap-1.5 px-1 text-muted-foreground">
          <MapPin aria-hidden className="size-3.5 shrink-0" />
          <span className="truncate">
            {task.place}
            {task.distance ? ` · ${task.distance}` : ""}
          </span>
        </span>
        {task.status && task.status !== "open" ? <StatusPill status={task.status} /> : null}
      </div>
    </article>
  )

  if (!href) return body
  return (
    <Link href={href} className="block rounded-card outline-none focus-visible:ring-2 focus-visible:ring-ink">
      {body}
    </Link>
  )
}
