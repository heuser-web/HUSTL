"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import { ArrowRight, Hand, Plus, Sparkles, Tag } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export const POST_OPTIONS = [
  {
    href: "/post/task",
    title: "Post a task",
    body: "Couch won't fit in the Uber? Post it.",
    icon: Hand,
    tone: "ember" as const,
  },
  {
    href: "/post/service",
    title: "Offer a service",
    body: "Cuts, tutoring, photos. Name your price.",
    icon: Sparkles,
    tone: "pine" as const,
  },
  {
    href: "/post/listing",
    title: "Sell something",
    body: "That mini-fridge isn't moving itself.",
    icon: Tag,
    tone: "pine" as const,
  },
]

/** The + button that opens the "what are you posting?" chooser. */
export function PostChooser({ trigger }: { trigger?: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button size="icon-lg" aria-label="Post something">
            <Plus className="size-6" strokeWidth={2.5} />
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="mx-auto w-full max-w-lg rounded-t-[28px] border-rule bg-card px-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] sm:bottom-6 sm:rounded-[28px] sm:border"
      >
        <SheetHeader className="px-2 pt-6 pb-1">
          <SheetTitle className="font-display text-4xl text-ink">What are you posting?</SheetTitle>
          <SheetDescription>Pick one. You can always post more.</SheetDescription>
        </SheetHeader>
        <ul className="flex flex-col divide-y divide-rule border-y border-rule">
          {POST_OPTIONS.map((option) => (
            <li key={option.href}>
              <Link
                href={option.href}
                onClick={() => setOpen(false)}
                className="group flex min-h-20 items-center gap-4 px-2 py-4 outline-none focus-visible:bg-sunk"
              >
                <span
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-2xl",
                    option.tone === "ember" ? "bg-ember-soft text-ember" : "bg-pine-soft text-pine",
                  )}
                >
                  <option.icon aria-hidden className="size-6" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-base font-semibold text-ink">{option.title}</span>
                  <span className="text-sm text-muted-foreground">{option.body}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}
