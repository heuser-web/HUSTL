import { cn } from "cn"

const sizes = {
  sm: "text-[1.7rem]",
  md: "text-4xl",
  lg: "text-6xl",
  xl: "text-[clamp(4.5rem,18vw,10rem)]",
} as const

/** The HUSTL wordmark: Anton, ink on paper, with an ember full stop. */
export function Logo({
  size = "md",
  className,
  as: Tag = "span",
}: {
  size?: keyof typeof sizes
  className?: string
  as?: "span" | "div" | "h1"
}) {
  return (
    <Tag className={cn("inline-flex items-baseline font-wordmark text-ink select-none", sizes[size], className)}>
      HUSTL
      <span aria-hidden className="text-ember">
        .
      </span>
    </Tag>
  )
}
