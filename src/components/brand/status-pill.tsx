import { cn } from "cn"
import { TASK_STATUSES, type StatusTone, type TaskStatus } from "@/lib/catalog"

const toneClass: Record<StatusTone, string> = {
  lime: "bg-lime/12 text-lime ring-lime/30",
  purple: "bg-purple/18 text-purple-text ring-purple/40",
  warning: "bg-warning/12 text-warning ring-warning/30",
  danger: "bg-danger/12 text-danger ring-danger/30",
  muted: "bg-surface-2 text-muted-foreground ring-line-strong",
}

/** Task/booking lifecycle state, readable at a glance. */
export function StatusPill({ status, className }: { status: TaskStatus; className?: string }) {
  const meta = TASK_STATUSES.find((s) => s.key === status) ?? TASK_STATUSES[0]
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ring-1",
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
