import { cn } from "cn"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const GRADIENTS = [
  "from-lime to-[#7dd321]",
  "from-purple to-[#4b2fd6]",
  "from-[#4dd8ff] to-purple",
  "from-[#ffb84d] to-[#ff5c8a]",
  "from-lime to-[#4dd8ff]",
  "from-[#ff5c8a] to-purple",
]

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

/** Avatar with a deterministic gradient + initials fallback (never a stock photo). */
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
  const gradient = GRADIENTS[hash(name) % GRADIENTS.length]
  return (
    <Avatar className={cn("shrink-0", className)} style={{ width: size, height: size }}>
      {src ? <AvatarImage src={src} alt="" /> : null}
      <AvatarFallback
        className={cn("bg-gradient-to-br font-bold text-bg", gradient)}
        style={{ fontSize: Math.round(size * 0.38) }}
      >
        <span aria-hidden>{initials(name)}</span>
        <span className="sr-only">{name}</span>
      </AvatarFallback>
    </Avatar>
  )
}
