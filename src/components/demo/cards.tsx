import Link from "next/link"
import { MapPin } from "lucide-react"
import { cn } from "cn"
import { Photo } from "@/components/brand/photo"
import { PricePill } from "@/components/brand/price-pill"
import { Rating } from "@/components/brand/stars"
import { UserAvatar } from "@/components/brand/user-avatar"
import { CONDITIONS, SERVICE_CATEGORIES, labelFor } from "@/lib/catalog"
import { formatCents } from "@/lib/money"
import { user, type DemoListing, type DemoService } from "@/demo/data"

const priceSuffix = { fixed: undefined, hourly: "/hr", starting_at: "+" } as const

export function ServiceCard({ service, className }: { service: DemoService; className?: string }) {
  const provider = user(service.providerId)
  return (
    <Link
      href={`/services/${service.id}`}
      className={cn(
        "group block overflow-hidden rounded-card bg-card ring-1 ring-rule transition-[box-shadow,transform] duration-200 outline-none hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-22px_rgb(26_23_18/0.45)] focus-visible:ring-2 focus-visible:ring-ink",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sunk">
        <Photo
          photo={service.photos[0]!}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <PricePill
          cents={service.priceCents}
          suffix={priceSuffix[service.priceType]}
          className="absolute right-3 bottom-3 shadow-sm"
        />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-medium text-ember">{labelFor(SERVICE_CATEGORIES, service.category)}</p>
          <h3 className="mt-1 font-serif text-xl leading-snug font-medium tracking-[-0.015em] text-ink">
            {service.title}
          </h3>
          <p className="mt-1 text-sm text-ink-2">{service.tagline}</p>
        </div>
        <div className="flex items-center gap-2.5 border-t border-rule pt-3">
          <UserAvatar name={provider.name} size={30} />
          <span className="text-sm font-medium text-ink">{provider.name}</span>
          <Rating rating={provider.rating} count={provider.ratingCount} className="ml-auto" />
        </div>
      </div>
    </Link>
  )
}

export function ListingCard({ listing, className }: { listing: DemoListing; className?: string }) {
  const sold = listing.status === "sold"
  return (
    <Link
      href={`/market/${listing.id}`}
      className={cn(
        "group block outline-none focus-visible:rounded-card focus-visible:ring-2 focus-visible:ring-ink",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-card bg-sunk ring-1 ring-rule">
        <Photo
          photo={listing.photos[0]!}
          alt=""
          fill
          sizes="(min-width: 1024px) 240px, 50vw"
          className={cn("transition-transform duration-500 group-hover:scale-[1.04]", sold && "grayscale")}
        />
        {sold ? (
          <span className="label-caps absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 text-[0.62rem] text-paper">
            Sold
          </span>
        ) : null}
        {listing.courseCode ? (
          <span className="absolute top-3 left-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-ink shadow-sm">
            {listing.courseCode}
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="line-clamp-2 text-sm leading-snug font-medium text-ink">{listing.title}</h3>
        <span className="shrink-0 font-semibold text-pine tabular-nums">
          {sold ? (
            <s className="text-muted-foreground">{formatCents(listing.priceCents)}</s>
          ) : (
            formatCents(listing.priceCents)
          )}
        </span>
      </div>
      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
        <MapPin aria-hidden className="size-3" />
        {listing.meetup} · {labelFor(CONDITIONS, listing.condition)}
      </p>
    </Link>
  )
}
