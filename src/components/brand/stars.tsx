import { Star } from "lucide-react"
import { cn } from "cn"

/** "★ 4.9 (23)" or "New" when there are no ratings yet. */
export function Rating({ rating, count, className }: { rating: number | null; count: number; className?: string }) {
  if (!rating || count === 0) {
    return <span className={cn("text-xs font-medium text-muted-foreground", className)}>New</span>
  }
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)}>
      <Star aria-hidden className="size-3 fill-ink text-ink" />
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      <span>({count})</span>
      <span className="sr-only">
        {" "}
        rating from {count} review{count === 1 ? "" : "s"}
      </span>
    </span>
  )
}

/** Five stars, filled to the rating, for reviews. */
export function StarRow({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={`${rating} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={cn("size-3.5", i < rating ? "fill-ink text-ink" : "text-rule-strong")} />
      ))}
    </span>
  )
}
