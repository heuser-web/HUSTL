import type { ReactNode } from "react"
import { cn } from "cn"
import { AlertTriangle } from "lucide-react"

/** Friendly empty state. Every list in HUSTL gets one. */
export function EmptyState({
  icon,
  title,
  body,
  action,
  className,
}: {
  icon?: ReactNode
  title: string
  body?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border border-dashed border-rule-strong px-6 py-10 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="grid size-14 place-items-center rounded-full bg-sunk text-ink [&_svg]:size-6">{icon}</div>
      ) : null}
      <h3 className="font-display text-2xl text-balance">{title}</h3>
      {body ? <p className="max-w-xs text-sm text-pretty text-muted-foreground">{body}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}

/** Error state with an optional retry action. */
export function ErrorState({
  title = "That didn't load",
  body = "Probably us, not you. Give it another shot.",
  action,
  className,
}: {
  title?: string
  body?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 rounded-card bg-danger/5 px-6 py-10 text-center ring-1 ring-danger/20",
        className,
      )}
    >
      <div className="grid size-14 place-items-center rounded-full bg-danger/15 text-danger">
        <AlertTriangle aria-hidden className="size-6" />
      </div>
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="max-w-xs text-sm text-muted-foreground">{body}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
