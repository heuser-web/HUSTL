import Link from "next/link"
import { Bell, ChevronRight, Clock, LogOut, Shield, Star, Wallet } from "lucide-react"
import { BadgeList } from "@/components/brand/badges"
import { TaskCard } from "@/components/brand/task-card"
import { UserAvatar } from "@/components/brand/user-avatar"
import { ListingCard, ServiceCard } from "@/components/demo/cards"
import { ReviewList, Section } from "@/components/demo/detail"
import { LISTINGS, SERVICES, TASKS, reviewsAbout, user } from "@/demo/data"

const SETTINGS = [
  { href: "/earnings", label: "Earnings and payouts", icon: Wallet },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/admin", label: "Admin console (demo)", icon: Shield },
  { href: "/", label: "Sign out", icon: LogOut },
]

export function ProfileView({ userId }: { userId: string }) {
  const p = user(userId)
  const isMe = userId === "me"
  const services = SERVICES.filter((s) => s.providerId === userId)
  const listings = LISTINGS.filter((l) => l.sellerId === userId)
  const tasks = TASKS.filter((t) => t.posterId === userId || t.taskerId === userId)
  const reviews = reviewsAbout(userId)

  return (
    <div className="flex flex-col gap-10 pt-6 lg:pt-10">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <UserAvatar name={p.name} size={104} className="ring-4 ring-card" />
        <div className="flex-1">
          <h1 className="font-display text-4xl text-ink sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-ink-2">
            {p.year} · {p.major} · joined {p.joined}
          </p>
          {p.bio ? <p className="mt-3 max-w-xl leading-relaxed text-ink-2">{p.bio}</p> : null}
          <BadgeList badges={p.badges} className="mt-4" />
        </div>
      </header>

      <dl className="grid grid-cols-3 divide-x divide-rule rounded-card bg-card py-5 ring-1 ring-rule">
        <div className="px-4 text-center">
          <dt className="text-xs text-muted-foreground">Rating</dt>
          <dd className="mt-1 flex items-center justify-center gap-1 text-2xl font-semibold text-ink">
            <Star aria-hidden className="size-4 fill-ink" />
            {p.rating ? p.rating.toFixed(1) : "New"}
          </dd>
          <dd className="text-xs text-muted-foreground">{p.ratingCount} reviews</dd>
        </div>
        <div className="px-4 text-center">
          <dt className="text-xs text-muted-foreground">Jobs done</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">{p.jobs}</dd>
        </div>
        <div className="px-4 text-center">
          <dt className="text-xs text-muted-foreground">Replies</dt>
          <dd className="mt-1 flex items-center justify-center gap-1 text-sm font-semibold text-ink sm:text-base">
            <Clock aria-hidden className="size-4" />
            {p.responds}
          </dd>
        </div>
      </dl>

      {services.length ? (
        <Section title="Services">
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </Section>
      ) : null}

      {tasks.length ? (
        <Section title={isMe ? "Your jobs" : "Tasks"}>
          <div className="grid gap-3 lg:grid-cols-2">
            {tasks.map((t) => {
              const poster = user(t.posterId)
              return (
                <TaskCard
                  key={t.id}
                  href={`/tasks/${t.id}`}
                  task={{ ...t, poster: { name: poster.name, rating: poster.rating, ratingCount: poster.ratingCount } }}
                />
              )
            })}
          </div>
        </Section>
      ) : null}

      {listings.length ? (
        <Section title={isMe ? "Your listings" : "For sale"}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
            {listings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section title={`Reviews (${reviews.length})`}>
        <ReviewList reviews={reviews} />
      </Section>

      {isMe ? (
        <Section title="Settings">
          <ul className="divide-y divide-rule overflow-hidden rounded-card bg-card ring-1 ring-rule">
            {SETTINGS.map((s) => (
              <li key={s.href + s.label}>
                <Link
                  href={s.href}
                  className="flex min-h-14 items-center gap-3 px-5 text-ink transition-colors hover:bg-sunk/50"
                >
                  <s.icon aria-hidden className="size-5 text-ink-2" />
                  {s.label}
                  <ChevronRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </div>
  )
}
