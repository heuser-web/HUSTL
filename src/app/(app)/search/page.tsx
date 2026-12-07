import type { Metadata } from "next"
import { LISTINGS, SERVICES, TASKS, user } from "@/demo/data"
import { SearchView } from "./search-view"

export const metadata: Metadata = { title: "Search" }

export default function SearchPage() {
  const tasks = TASKS.filter((t) => t.posterId !== "me").map((t) => {
    const poster = user(t.posterId)
    return { ...t, poster: { name: poster.name, rating: poster.rating, ratingCount: poster.ratingCount } }
  })
  return (
    <div className="flex flex-col gap-6 pt-6 lg:pt-10">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">Search</h1>
      <SearchView tasks={tasks} services={SERVICES} listings={LISTINGS} />
    </div>
  )
}
