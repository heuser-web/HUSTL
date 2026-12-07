import { cn } from "cn"
import { formatCents } from "@/lib/money"

/** Price tag. Money is always pine green, set in tabular figures. */
export function PricePill({
  cents,
  suffix,
  size = "md",
  className,
}: {
  cents: number
  /** e.g. "/hr" or "+" for "starting at" */
  suffix?: string
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-pine font-semibold text-paper tabular-nums",
        size === "sm" && "h-6 px-2.5 text-xs",
        size === "md" && "h-8 px-3.5 text-sm",
        size === "lg" && "h-11 px-5 text-lg",
        className,
      )}
    >
      {formatCents(cents)}
      {suffix ? <span className="ml-0.5 font-medium opacity-80">{suffix}</span> : null}
    </span>
  )
}
