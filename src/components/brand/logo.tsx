import { cn } from "cn"

const sizes = {
  sm: "text-2xl",
  md: "text-4xl",
  lg: "text-6xl",
  xl: "text-[clamp(4.5rem,18vw,11rem)]",
} as const

/** The HUSTL wordmark: Anton, lime on dark. */
export function Logo({
  size = "md",
  className,
  as: Tag = "span",
}: {
  size?: keyof typeof sizes
  className?: string
  as?: "span" | "div" | "h1"
}) {
  return <Tag className={cn("inline-block font-display text-lime select-none", sizes[size], className)}>HUSTL</Tag>
}
