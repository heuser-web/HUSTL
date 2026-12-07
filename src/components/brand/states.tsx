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
        "flex flex-col items-center gap-3 rounded-card border border-dashed border-line-strong px-6 py-10 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="grid size-14 place-items-center rounded-full bg-surface-2 text-lime [&_svg]:size-6">{icon}</div>
      ) : null}
      <h3 className="text-lg font-bold text-balance">{title}</h3>
      {body ? <p className="max-w-xs text-sm text-pretty text-muted-foreground">{body}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}

/** Error state with an optional retry action. */
export function ErrorState({
  title = "that didn't load",
  body = "probably us, not you. give it another shot.",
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
        "flex flex-col items-center gap-3 rounded-card bg-danger/8 px-6 py-10 text-center ring-1 ring-danger/25",
        className,
      )}
    >
      <div className="grid size-14 place-items-center rounded-full bg-danger/15 text-danger">
        <AlertTriangle aria-hidden className="size-6" />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="max-w-xs text-sm text-muted-foreground">{body}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
