import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MapPin, ShieldCheck } from "lucide-react"
import { BackLink, PersonCard, ReportLink, Section } from "@/components/demo/detail"
import { Gallery } from "@/components/demo/gallery"
import { CONDITIONS, LISTING_CATEGORIES, labelFor } from "@/lib/catalog"
import { formatCents } from "@/lib/money"
import { CAMPUS, LISTINGS, listing as findListing, user } from "@/demo/data"
import { ListingActions } from "./listing-actions"

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }))
}

export async function generateMetadata({ params }: PageProps<"/market/[id]">): Promise<Metadata> {
  const { id } = await params
  return { title: findListing(id)?.title ?? "Listing" }
}

export default async function ListingPage({ params }: PageProps<"/market/[id]">) {
  const { id } = await params
  const l = findListing(id)
  if (!l) notFound()
  const seller = user(l.sellerId)

  return (
    <article className="flex flex-col gap-8 pt-4 lg:pt-8">
      <BackLink href="/home" label="Back to the market" />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="flex flex-col gap-8">
          <Gallery photos={l.photos} label={l.title} aspect="aspect-square sm:aspect-[4/3]" />
          <Section title="Description">
            <p className="max-w-prose leading-relaxed text-ink-2">{l.description}</p>
          </Section>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-sunk px-3 py-1.5 text-ink">
                {labelFor(LISTING_CATEGORIES, l.category)}
              </span>
              <span className="rounded-full bg-sunk px-3 py-1.5 text-ink">{labelFor(CONDITIONS, l.condition)}</span>
              {l.courseCode ? (
                <span className="rounded-full bg-ink px-3 py-1.5 text-paper">For {l.courseCode}</span>
              ) : null}
            </div>
            <h1 className="font-display text-4xl text-ink">{l.title}</h1>
            <p className="text-3xl font-semibold text-pine tabular-nums">{formatCents(l.priceCents)}</p>
            <p className="flex items-center gap-1.5 text-sm text-ink-2">
              <MapPin aria-hidden className="size-4 text-ember" />
              Suggested meetup: {l.meetup} · posted {l.postedAgo}
            </p>
          </header>

          <div className="rounded-card bg-card p-6 ring-1 ring-rule">
            <ListingActions
              priceCents={l.priceCents}
              feeBps={CAMPUS.feeBps}
              cash={l.cash}
              sellerFirst={seller.name.split(" ")[0]!}
              isMine={l.sellerId === "me"}
              sold={l.status === "sold"}
            />
          </div>
          <PersonCard userId={l.sellerId} role={l.sellerId === "me" ? "You're selling this" : "Sold by"} />
          <p className="flex gap-3 rounded-2xl bg-sunk p-4 text-sm text-ink-2">
            <ShieldCheck aria-hidden className="size-5 shrink-0 text-pine" />
            Meet in a busy campus spot like the Student Union, check the item before you confirm, and keep payment in
            the app.
          </p>
          <ReportLink what="listing" />
        </aside>
      </div>
    </article>
  )
}
