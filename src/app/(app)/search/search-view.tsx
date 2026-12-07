"use client"

import { useEffect, useMemo, useState } from "react"
import { Clock, Search, X } from "lucide-react"
import { cn } from "cn"
import { EmptyState } from "@/components/brand/states"
import { TaskCard, type TaskCardData } from "@/components/brand/task-card"
import { ListingCard, ServiceCard } from "@/components/demo/cards"
import { Input } from "@/components/ui/input"
import type { DemoListing, DemoService } from "@/demo/data"

const KINDS = [
  { key: "all", label: "Everything" },
  { key: "tasks", label: "Tasks" },
  { key: "services", label: "Services" },
  { key: "market", label: "Market" },
] as const
const STORAGE_KEY = "hustl:recent-searches"
const SUGGESTED = ["CHEM 121", "airport", "haircut", "mini-fridge", "moving"]

export function SearchView({
  tasks,
  services,
  listings,
}: {
  tasks: TaskCardData[]
  services: DemoService[]
  listings: DemoListing[]
}) {
  const [q, setQ] = useState("")
  const [kind, setKind] = useState<(typeof KINDS)[number]["key"]>("all")
  const [recent, setRecent] = useState<string[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as unknown
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage after hydration
      if (Array.isArray(saved)) setRecent(saved.filter((s): s is string => typeof s === "string").slice(0, 6))
    } catch {
      // Ignore bad storage.
    }
  }, [])

  function remember(term: string) {
    const t = term.trim()
    if (!t) return
    const next = [t, ...recent.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 6)
    setRecent(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const needle = q.trim().toLowerCase()
  const match = (...fields: (string | undefined)[]) => fields.some((f) => f?.toLowerCase().includes(needle))
  const results = useMemo(
    () => ({
      tasks: needle ? tasks.filter((t) => match(t.title, t.place, t.category)) : [],
      services: needle ? services.filter((s) => match(s.title, s.tagline, s.description, s.category)) : [],
      listings: needle ? listings.filter((l) => match(l.title, l.courseCode, l.description, l.category)) : [],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- match only closes over needle
    [needle, tasks, services, listings],
  )
  const count =
    (kind === "all" || kind === "tasks" ? results.tasks.length : 0) +
    (kind === "all" || kind === "services" ? results.services.length : 0) +
    (kind === "all" || kind === "market" ? results.listings.length : 0)

  return (
    <div className="flex flex-col gap-6">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          remember(q)
        }}
        className="relative"
      >
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <label htmlFor="search-input" className="sr-only">
          Search HUSTL
        </label>
        <Input
          id="search-input"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onBlur={() => remember(q)}
          placeholder="Try “CHEM 121” or “airport”"
          className="h-14 pl-12 text-lg"
        />
        {q ? (
          <button
            type="button"
            onClick={() => setQ("")}
            className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-sunk"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </form>

      <div role="group" aria-label="Filter results" className="flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <button
            key={k.key}
            type="button"
            aria-pressed={kind === k.key}
            onClick={() => setKind(k.key)}
            className={cn(
              "h-11 rounded-full px-4 text-sm font-medium pointer-fine:h-9",
              kind === k.key ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-rule",
            )}
          >
            {k.label}
          </button>
        ))}
      </div>

      {!needle ? (
        <div className="flex flex-col gap-6">
          {recent.length ? (
            <section>
              <h2 className="label-caps mb-3 text-muted-foreground">Recent</h2>
              <ul className="flex flex-col">
                {recent.map((r) => (
                  <li key={r}>
                    <button
                      type="button"
                      onClick={() => setQ(r)}
                      className="flex min-h-11 w-full items-center gap-3 text-left text-ink hover:text-ember"
                    >
                      <Clock aria-hidden className="size-4 text-muted-foreground" /> {r}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section>
            <h2 className="label-caps mb-3 text-muted-foreground">Popular at UNR</h2>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setQ(s)
                    remember(s)
                  }}
                  className="h-11 rounded-full bg-sunk px-4 text-sm font-medium text-ink hover:bg-[#e2d9c9] pointer-fine:h-9"
                >
                  {s}
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : count === 0 ? (
        <EmptyState title={`Nothing for “${q.trim()}”`} body="Try a course code, a landmark, or post it as a task." />
      ) : (
        <div className="flex flex-col gap-8">
          <p className="text-sm text-muted-foreground" role="status">
            {count} result{count === 1 ? "" : "s"}
          </p>
          {(kind === "all" || kind === "tasks") && results.tasks.length ? (
            <section className="flex flex-col gap-3">
              <h2 className="label-caps text-muted-foreground">Tasks</h2>
              <div className="grid gap-3 lg:grid-cols-2">
                {results.tasks.map((t) => (
                  <TaskCard key={t.id} task={t} href={`/tasks/${t.id}`} />
                ))}
              </div>
            </section>
          ) : null}
          {(kind === "all" || kind === "services") && results.services.length ? (
            <section className="flex flex-col gap-3">
              <h2 className="label-caps text-muted-foreground">Services</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.services.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </section>
          ) : null}
          {(kind === "all" || kind === "market") && results.listings.length ? (
            <section className="flex flex-col gap-3">
              <h2 className="label-caps text-muted-foreground">Market</h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
                {results.listings.map((l) => (
                  <ListingCard key={l.id} listing={l} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      )}
    </div>
  )
}
