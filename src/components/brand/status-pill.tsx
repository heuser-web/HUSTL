import { cn } from "cn"
import { TASK_STATUSES, type StatusTone, type TaskStatus } from "@/lib/catalog"

const toneClass: Record<StatusTone, string> = {
  pine: "bg-pine-soft text-pine",
  ink: "bg-card text-ink ring-1 ring-rule-strong",
  warn: "bg-warn-soft text-warn",
  danger: "bg-danger/10 text-danger",
  muted: "bg-sunk text-muted-foreground",
}

/** Task/booking lifecycle state, readable at a glance. */
export function StatusPill({ status, className }: { status: TaskStatus; className?: string }) {
  const meta = TASK_STATUSES.find((s) => s.key === status) ?? TASK_STATUSES[0]
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold",
        toneClass[meta.tone],
        className,
      )}
      title={meta.hint}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  )
}
