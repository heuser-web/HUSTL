import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowLeft, Clock, Flag } from "lucide-react"
import { cn } from "cn"
import { BadgeList } from "@/components/brand/badges"
import { Rating, StarRow } from "@/components/brand/stars"
import { UserAvatar } from "@/components/brand/user-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { user, type DemoReview } from "@/demo/data"

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-11 items-center gap-2 rounded-full pr-3 text-sm font-medium text-ink-2 hover:text-ink"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {label}
    </Link>
  )
}

export function Section({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border-t border-rule pt-6", className)}>
      <h2 className="label-caps mb-4 text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function PersonCard({ userId, role }: { userId: string; role: string }) {
  const p = user(userId)
  return (
    <Link
      href={userId === "me" ? "/profile" : `/u/${userId}`}
      className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-rule transition-shadow hover:shadow-[0_10px_30px_-20px_rgb(26_23_18/0.4)]"
    >
      <UserAvatar name={p.name} size={52} />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{role}</p>
        <p className="font-semibold text-ink">{p.name}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          <Rating rating={p.rating} count={p.ratingCount} />
          <span aria-hidden>·</span>
          <span>{p.jobs} jobs</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden className="size-3" /> replies {p.responds}
          </span>
        </div>
        <BadgeList badges={p.badges} className="mt-2" />
      </div>
    </Link>
  )
}

export function ReviewList({ reviews }: { reviews: DemoReview[] }) {
  if (reviews.length === 0) return <p className="text-sm text-muted-foreground">No reviews yet.</p>
  return (
    <ul className="divide-y divide-rule">
      {reviews.map((r) => {
        const author = user(r.authorId)
        return (
          <li key={r.id} className="flex gap-3 py-4 first:pt-0">
            <UserAvatar name={author.name} size={36} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-sm font-semibold text-ink">{author.name}</span>
                <StarRow rating={r.rating} />
                <span className="text-xs text-muted-foreground">
                  {r.context} · {r.at}
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed text-ink-2">{r.body}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function ReportLink({ what }: { what: string }) {
  return (
    <p className="flex items-center gap-2 text-xs text-muted-foreground">
      <Flag aria-hidden className="size-3.5" />
      Something off about this {what}?{" "}
      <Link href="/admin" className="underline underline-offset-2 hover:text-ink">
        Report it
      </Link>
    </p>
  )
}

export function DetailSkeleton() {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-6 pt-6">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-6 w-24 rounded-full" />
      <Skeleton className="aspect-[16/9] w-full rounded-card" />
      <Skeleton className="h-10 w-4/5 rounded-full" />
      <Skeleton className="h-4 w-3/5 rounded-full" />
      <Skeleton className="h-28 w-full rounded-card" />
    </div>
  )
}
