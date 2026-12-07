import { Photo } from "@/components/brand/photo"
import type { PhotoKey } from "@/demo/photos"

const SPOTS: { photo: PhotoKey; name: string; use: string }[] = [
  { photo: "campus-knowledge-center", name: "Knowledge Center", use: "Tutoring, textbook swaps" },
  { photo: "campus-student-union", name: "Joe Crowley Student Union", use: "Meetups, food runs" },
  { photo: "campus-lawlor", name: "Lawlor Events Center", use: "Game-day tickets, rides" },
]

export function CampusBand() {
  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="label-caps text-muted-foreground">Live at the University of Nevada, Reno</p>
            <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">
              One campus at a time, <em className="text-ember">done right.</em>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-ink-2 lg:justify-self-end">
            Every pickup, drop-off and meetup is a place you already know. No addresses on public posts, ever.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {SPOTS.map((s, i) => (
            <li key={s.name}>
              <figure>
                <div
                  className={`relative overflow-hidden rounded-card bg-sunk ring-1 ring-rule ${i === 1 ? "aspect-[4/5] sm:-mt-6" : "aspect-[4/5]"}`}
                >
                  <Photo photo={s.photo} alt={s.name} fill sizes="(min-width: 640px) 33vw, 100vw" />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-ink">{s.name}</span>
                  <span className="text-muted-foreground">{s.use}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
