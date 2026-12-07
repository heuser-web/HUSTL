"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { cn } from "cn"
import { EmptyState } from "@/components/brand/states"
import { PopIn } from "@/components/brand/pop-in"
import { TaskCard, type TaskCardData } from "@/components/brand/task-card"
import { ListingCard, ServiceCard } from "@/components/demo/cards"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LISTING_CATEGORIES, SERVICE_CATEGORIES, TASK_CATEGORIES } from "@/lib/catalog"
import type { DemoListing, DemoService } from "@/demo/data"

const URGENCY_RANK = { asap: 0, today: 1, scheduled: 2, this_week: 3 } as const

function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { key: T; label: string }[]
  value: T | "all"
  onChange: (v: T | "all") => void
  label: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
    >
      {[{ key: "all" as const, label: "All" }, ...options].map((o) => {
        const active = value === o.key
        return (
          <button
            key={o.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.key)}
            className={cn(
              "h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors pointer-fine:h-9",
              active ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-rule hover:ring-rule-strong",
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function HomeFeed({
  tasks,
  services,
  listings,
}: {
  tasks: (TaskCardData & { createdRank: number })[]
  services: DemoService[]
  listings: DemoListing[]
}) {
  const [taskCat, setTaskCat] = useState<(typeof TASK_CATEGORIES)[number]["key"] | "all">("all")
  const [sort, setSort] = useState<"urgent" | "pay">("urgent")
  const [serviceCat, setServiceCat] = useState<(typeof SERVICE_CATEGORIES)[number]["key"] | "all">("all")
  const [marketCat, setMarketCat] = useState<(typeof LISTING_CATEGORIES)[number]["key"] | "all">("all")
  const [course, setCourse] = useState("")

  const visibleTasks = useMemo(() => {
    const list = tasks.filter((t) => taskCat === "all" || t.category === taskCat)
    return [...list].sort((a, b) =>
      sort === "pay"
        ? b.priceCents - a.priceCents
        : URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency] || a.createdRank - b.createdRank,
    )
  }, [tasks, taskCat, sort])

  const visibleServices = services.filter((s) => serviceCat === "all" || s.category === serviceCat)

  const needle = course.trim().toUpperCase().replace(/\s+/g, " ")
  const visibleListings = listings.filter(
    (l) =>
      (marketCat === "all" || l.category === marketCat) &&
      (!needle || (l.courseCode ?? "").toUpperCase().includes(needle) || l.title.toUpperCase().includes(needle)),
  )

  return (
    <Tabs defaultValue="tasks" className="gap-6">
      <TabsList className="w-full sm:w-fit">
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="services">Services</TabsTrigger>
        <TabsTrigger value="market">Market</TabsTrigger>
      </TabsList>

      <TabsContent value="tasks" className="flex flex-col gap-5">
        <Chips label="Task categories" options={TASK_CATEGORIES} value={taskCat} onChange={setTaskCat} />
        <div className="flex items-center justify-between text-sm">
          <p className="text-muted-foreground">{visibleTasks.length} open near you</p>
          <label className="flex items-center gap-2 text-ink-2">
            <span className="sr-only sm:not-sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "urgent" | "pay")}
              className="h-11 rounded-full border border-rule-strong bg-card px-3 text-sm font-medium text-ink pointer-fine:h-9"
            >
              <option value="urgent">Most urgent</option>
              <option value="pay">Highest pay</option>
            </select>
          </label>
        </div>
        {visibleTasks.length === 0 ? (
          <EmptyState title="Nothing in this category yet" body="Check back soon, or post one yourself." />
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {visibleTasks.map((t, i) => (
              <PopIn key={t.id} index={i}>
                <TaskCard task={t} href={`/tasks/${t.id}`} />
              </PopIn>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="services" className="flex flex-col gap-5">
        <Chips label="Service categories" options={SERVICE_CATEGORIES} value={serviceCat} onChange={setServiceCat} />
        {visibleServices.length === 0 ? (
          <EmptyState title="No one offers this yet" body="Got the skill? This could be you." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((s, i) => (
              <PopIn key={s.id} index={i}>
                <ServiceCard service={s} />
              </PopIn>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="market" className="flex flex-col gap-5">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <label htmlFor="course-search" className="sr-only">
            Search textbooks by course code
          </label>
          <Input
            id="course-search"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Search by course code, like CHEM 121"
            className="pl-11"
          />
        </div>
        <Chips label="Market categories" options={LISTING_CATEGORIES} value={marketCat} onChange={setMarketCat} />
        {visibleListings.length === 0 ? (
          <EmptyState title="No matches" body="Try a different course code or category." />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
            {visibleListings.map((l, i) => (
              <PopIn key={l.id} index={i}>
                <ListingCard listing={l} />
              </PopIn>
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}
