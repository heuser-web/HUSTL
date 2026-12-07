"use client"

import { useState } from "react"
import { toast } from "sonner"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import type { ADMIN_QUEUE } from "@/demo/data"

type Item = (typeof ADMIN_QUEUE)[number]

export function ModerationQueue({ items }: { items: Item[] }) {
  const [resolved, setResolved] = useState<Record<string, "approved" | "removed">>({})
  return (
    <ul className="divide-y divide-rule overflow-hidden rounded-card bg-card ring-1 ring-rule">
      {items.map((item) => {
        const done = resolved[item.id]
        return (
          <li key={item.id} className={cn("flex flex-col gap-3 p-5 sm:flex-row sm:items-center", done && "opacity-60")}>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                    item.verdict === "blocked" ? "bg-danger/10 text-danger" : "bg-warn-soft text-warn",
                  )}
                >
                  {item.verdict === "blocked" ? "Auto-blocked" : "Needs review"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.author} · {item.at} ago
                </span>
              </div>
              <p className="mt-2 font-medium text-ink">&ldquo;{item.title}&rdquo;</p>
              <p className="mt-1 text-sm text-ink-2">{item.reason}</p>
            </div>
            {done ? (
              <span className="text-sm font-semibold text-ink-2">{done === "approved" ? "Approved" : "Removed"}</span>
            ) : (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setResolved((r) => ({ ...r, [item.id]: "approved" }))
                    toast("Approved. The post is live.")
                  }}
                >
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    setResolved((r) => ({ ...r, [item.id]: "removed" }))
                    toast("Removed. The poster was told why.")
                  }}
                >
                  Remove
                </Button>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
