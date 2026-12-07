import { BadgeCheck, Flame, Star, Zap } from "lucide-react"
import { cn } from "cn"
import { BADGES, type BadgeKey } from "@/demo/data"

const ICON = { verified: BadgeCheck, top_rated: Star, fast_responder: Zap, new_hustler: Flame }
const TONE: Record<BadgeKey, string> = {
  verified: "bg-card text-ink ring-1 ring-rule-strong",
  top_rated: "bg-pine-soft text-pine",
  fast_responder: "bg-sunk text-ink",
  new_hustler: "bg-ember-soft text-ember",
}

export function BadgeList({ badges, className }: { badges: BadgeKey[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {badges.map((b) => {
        const Icon = ICON[b]
        return (
          <li
            key={b}
            title={BADGES[b].hint}
            className={cn("inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold", TONE[b])}
          >
            <Icon aria-hidden className="size-3.5" />
            {BADGES[b].label}
          </li>
        )
      })}
    </ul>
  )
}
