import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check, Clock, MapPin } from "lucide-react"
import { PricePill } from "@/components/brand/price-pill"
import { BackLink, PersonCard, ReportLink, ReviewList, Section } from "@/components/demo/detail"
import { Gallery } from "@/components/demo/gallery"
import { SERVICE_CATEGORIES, labelFor } from "@/lib/catalog"
import { CAMPUS, SERVICES, reviewsAbout, service as findService, user } from "@/demo/data"
import { BookingPicker } from "./booking-picker"

export function generateStaticParams() {
  return SERVICES.map((s) => ({ id: s.id }))
}

export async function generateMetadata({ params }: PageProps<"/services/[id]">): Promise<Metadata> {
  const { id } = await params
  return { title: findService(id)?.title ?? "Service" }
}

const SUFFIX = { fixed: undefined, hourly: "/hr", starting_at: "+" } as const
const PRICE_LABEL = { fixed: "Price", hourly: "Per hour", starting_at: "Starting at" } as const

export default async function ServicePage({ params }: PageProps<"/services/[id]">) {
  const { id } = await params
  const s = findService(id)
  if (!s) notFound()
  const provider = user(s.providerId)
  const reviews = reviewsAbout(s.providerId)

  return (
    <article className="flex flex-col gap-8 pt-4 lg:pt-8">
      <BackLink href="/home" label="Back to services" />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="flex flex-col gap-8">
          <Gallery photos={s.photos} label={s.title} />
          <header className="flex flex-col gap-3">
            <p className="text-sm font-medium text-ember">{labelFor(SERVICE_CATEGORIES, s.category)}</p>
            <h1 className="font-display text-4xl text-ink sm:text-5xl">{s.title}</h1>
            <p className="text-lg text-ink-2">{s.tagline}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="size-4" /> {s.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden className="size-4 text-ember" /> {s.place}
              </span>
            </div>
          </header>
          <Section title="About">
            <p className="max-w-prose leading-relaxed text-ink-2">{s.description}</p>
          </Section>
          <Section title="What's included">
            <ul className="flex flex-col gap-2.5">
              {s.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-ink">
                  <span className="grid size-6 place-items-center rounded-full bg-pine-soft text-pine">
                    <Check aria-hidden className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Section>
          <Section title={`Reviews for ${provider.name.split(" ")[0]} (${reviews.length})`}>
            <ReviewList reviews={reviews} />
          </Section>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
          <div className="flex flex-col gap-5 rounded-card bg-card p-6 ring-1 ring-rule">
            <div className="flex items-baseline justify-between">
              <p className="label-caps text-muted-foreground">{PRICE_LABEL[s.priceType]}</p>
              <PricePill cents={s.priceCents} suffix={SUFFIX[s.priceType]} size="lg" />
            </div>
            <BookingPicker
              availability={s.availability}
              priceCents={s.priceCents}
              feeBps={CAMPUS.feeBps}
              providerFirst={provider.name.split(" ")[0]!}
            />
          </div>
          <PersonCard userId={s.providerId} role="Offered by" />
          <ReportLink what="listing" />
        </aside>
      </div>
    </article>
  )
}
