import Link from "next/link"
import { Clock, MapPin, Star } from "lucide-react"
import { cn } from "cn"
import { TASK_CATEGORIES, URGENCIES, labelFor, type TaskCategory, type TaskStatus, type Urgency } from "@/lib/catalog"
import { CategoryIcon } from "./category-icon"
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
}

export function TaskCard({ task, href, className }: { task: TaskCardData; href?: string; className?: string }) {
  const urgent = task.urgency === "asap"
  const body = (
    <article
      className={cn(
        "group relative flex flex-col gap-3.5 rounded-card bg-surface p-5 ring-1 ring-line transition-[box-shadow,transform] duration-200",
        href && "focus-within:ring-lime hover:-translate-y-0.5 hover:ring-line-strong",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <UserAvatar name={task.poster.name} src={task.poster.avatarUrl} size={44} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{task.poster.name}</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              {task.poster.rating ? (
                <>
                  <Star aria-hidden className="size-3 fill-lime text-lime" />
                  <span className="text-text">{task.poster.rating.toFixed(1)}</span>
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

      <h3 className="text-lg leading-snug font-bold text-balance">{task.title}</h3>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-text">
          <CategoryIcon category={task.category} className="size-3.5 text-lime" />
          {labelFor(TASK_CATEGORIES, task.category)}
        </span>
        <span
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-full px-3",
            urgent ? "bg-purple-text text-bg" : "bg-surface-2 text-text",
          )}
        >
          <Clock aria-hidden className="size-3.5" />
          {labelFor(URGENCIES, task.urgency)}
        </span>
        <span className="inline-flex h-7 min-w-0 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-muted-foreground">
          <MapPin aria-hidden className="size-3.5 shrink-0" />
          <span className="truncate">{task.place}</span>
        </span>
        {task.status && task.status !== "open" ? <StatusPill status={task.status} /> : null}
      </div>
    </article>
  )

  if (!href) return body
  return (
    <Link href={href} className="block rounded-card outline-none focus-visible:ring-3 focus-visible:ring-lime">
      {body}
    </Link>
  )
}
