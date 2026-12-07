import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Bell, Search } from "lucide-react"
import { Photo } from "@/components/brand/photo"
import { StatusPill } from "@/components/brand/status-pill"
import { UserAvatar } from "@/components/brand/user-avatar"
import { LISTINGS, NOTIFICATIONS, SERVICES, TASKS, user } from "@/demo/data"
import { HomeFeed } from "./home-feed"

export const metadata: Metadata = { title: "Home" }

export default function HomePage() {
  const me = user("me")
  const active = TASKS.find((t) => t.posterId === "me" && t.status === "in_progress")
  const tasker = active?.taskerId ? user(active.taskerId) : null
  const unread = NOTIFICATIONS.filter((n) => n.unread).length

  const feedTasks = TASKS.filter((t) => t.posterId !== "me" && t.status === "open").map((t, i) => {
    const poster = user(t.posterId)
    return {
      id: t.id,
      title: t.title,
      category: t.category,
      priceCents: t.priceCents,
      urgency: t.urgency,
      place: t.place,
      postedAgo: t.postedAgo,
      status: t.status,
      photo: t.photo,
      distance: t.distance,
      createdRank: i,
      poster: { name: poster.name, rating: poster.rating, ratingCount: poster.ratingCount },
    }
  })

  return (
    <div className="flex flex-col gap-8 pt-6 lg:pt-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">University of Nevada, Reno</p>
          <h1 className="font-display mt-1 text-4xl text-ink sm:text-5xl">
            Hey {me.name.split(" ")[0]}, <em className="text-ember">what&apos;s the move?</em>
          </h1>
        </div>
        <Link
          href="/notifications"
          className="relative grid size-11 shrink-0 place-items-center rounded-full bg-card ring-1 ring-rule lg:hidden"
        >
          <Bell aria-hidden className="size-5" />
          <span className="sr-only">Notifications ({unread} unread)</span>
          {unread ? <span aria-hidden className="absolute top-2.5 right-2.5 size-2 rounded-full bg-ember" /> : null}
        </Link>
      </header>

      <Link
        href="/search"
        className="flex h-12 items-center gap-3 rounded-xl border border-rule-strong bg-card px-4 text-muted-foreground transition-colors hover:border-ink"
      >
        <Search aria-hidden className="size-4" />
        Search tasks, services, stuff for sale
      </Link>

      {active && tasker ? (
        <Link
          href={`/tasks/${active.id}`}
          className="group grid grid-cols-[88px_1fr] overflow-hidden rounded-card bg-card ring-1 ring-rule transition-shadow hover:shadow-[0_14px_34px_-22px_rgb(26_23_18/0.45)] sm:grid-cols-[140px_1fr]"
        >
          <div className="relative min-h-full bg-sunk">
            {active.photo ? <Photo photo={active.photo} alt="" fill sizes="140px" eager /> : null}
          </div>
          <div className="flex flex-col gap-2 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="label-caps text-ember">Your job</span>
              <StatusPill status={active.status} />
            </div>
            <p className="font-serif text-lg leading-snug font-medium text-ink">{active.title}</p>
            <p className="flex items-center gap-2 text-sm text-ink-2">
              <UserAvatar name={tasker.name} size={24} />
              {tasker.name.split(" ")[0]} is on the way · {active.when}
              <ArrowRight aria-hidden className="ml-auto size-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </Link>
      ) : null}

      <HomeFeed tasks={feedTasks} services={SERVICES} listings={LISTINGS} />
    </div>
  )
}
