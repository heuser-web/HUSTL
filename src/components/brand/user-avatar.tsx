import { cn } from "cn"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Muted, paper-friendly fills. Ink initials on every one are 10:1 or better.
const FILLS = ["bg-[#e8d5c4]", "bg-[#d6e2d3]", "bg-[#ecd5cf]", "bg-[#d5dce6]", "bg-[#eadfc0]", "bg-[#ddd6e6]"]

function hash(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) | 0
  return Math.abs(h)
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? "?"
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : ""
  return (first + last).toUpperCase()
}

/** Avatar with a deterministic muted fill + initials fallback (never a stock photo). */
export function UserAvatar({
  name,
  src,
  size = 40,
  className,
}: {
  name: string
  src?: string | null
  size?: number
  className?: string
}) {
  const fill = FILLS[hash(name) % FILLS.length]
  return (
    <Avatar className={cn("shrink-0", className)} style={{ width: size, height: size }}>
      {src ? <AvatarImage src={src} alt="" /> : null}
      <AvatarFallback className={cn("font-semibold text-ink", fill)} style={{ fontSize: Math.round(size * 0.38) }}>
        <span aria-hidden>{initials(name)}</span>
        <span className="sr-only">{name}</span>
      </AvatarFallback>
    </Avatar>
  )
}
