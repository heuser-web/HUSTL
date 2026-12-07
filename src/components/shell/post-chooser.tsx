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
    body: "couch won't fit in the uber? post it.",
    icon: Hand,
    accent: "purple" as const,
  },
  {
    href: "/post/service",
    title: "Offer a service",
    body: "cuts, tutoring, photos. name your price.",
    icon: Sparkles,
    accent: "lime" as const,
  },
  {
    href: "/post/listing",
    title: "Sell something",
    body: "that mini-fridge isn't moving itself.",
    icon: Tag,
    accent: "lime" as const,
  },
]

/** Big lime + that opens the "what are you posting?" chooser. */
export function PostChooser({ trigger }: { trigger?: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button size="icon-lg" aria-label="Post something" className="shadow-[0_10px_40px_-10px_var(--lime)]">
            <Plus className="size-7" strokeWidth={3} />
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="mx-auto w-full max-w-lg rounded-t-[28px] border-line bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] sm:bottom-6 sm:rounded-[28px] sm:border"
      >
        <SheetHeader className="px-2 pt-6 pb-1">
          <SheetTitle className="font-display text-4xl text-text">what&apos;s the move?</SheetTitle>
          <SheetDescription>pick one. you can always post more.</SheetDescription>
        </SheetHeader>
        <ul className="flex flex-col gap-2.5">
          {POST_OPTIONS.map((option) => (
            <li key={option.href}>
              <Link
                href={option.href}
                onClick={() => setOpen(false)}
                className="group flex min-h-20 items-center gap-4 rounded-3xl bg-surface-2 p-4 ring-1 ring-line transition-colors outline-none hover:bg-surface-3 focus-visible:ring-3 focus-visible:ring-lime"
              >
                <span
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-2xl",
                    option.accent === "purple" ? "bg-purple-deep text-white" : "bg-lime text-bg",
                  )}
                >
                  <option.icon aria-hidden className="size-6" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-base font-bold">{option.title}</span>
                  <span className="text-sm text-muted-foreground">{option.body}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-lime"
                />
              </Link>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}
