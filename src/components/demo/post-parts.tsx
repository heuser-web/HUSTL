"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { Check, ShieldCheck } from "lucide-react"
import { cn } from "cn"
import { Photo } from "@/components/brand/photo"
import { SuccessBurst } from "@/components/brand/success-burst"
import { Button } from "@/components/ui/button"
import type { PhotoKey } from "@/demo/photos"

export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function ChoiceChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly { key: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={value === o.key}
            onClick={() => onChange(o.key)}
            className={cn(
              "h-11 rounded-full px-4 text-sm font-medium transition-colors",
              value === o.key ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-rule hover:ring-rule-strong",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

/** Pick photos from the sample set (the real app uploads and resizes yours). */
export function PhotoPicker({
  options,
  selected,
  onToggle,
  max = 6,
}: {
  options: PhotoKey[]
  selected: PhotoKey[]
  onToggle: (p: PhotoKey) => void
  max?: number
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium text-ink">Photos</legend>
      <p className="mb-3 text-xs text-muted-foreground">
        Up to {max}. In this demo, pick from sample photos. The first one is the cover.
      </p>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {options.map((p) => {
          const index = selected.indexOf(p)
          const on = index >= 0
          return (
            <button
              key={p}
              type="button"
              aria-pressed={on}
              aria-label={`${on ? "Remove" : "Add"} sample photo ${p.replace(/^\w+-/, "").replace(/-/g, " ")}`}
              disabled={!on && selected.length >= max}
              onClick={() => onToggle(p)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl bg-sunk transition disabled:opacity-40",
                on ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "ring-1 ring-rule hover:ring-rule-strong",
              )}
            >
              <Photo photo={p} alt="" fill sizes="96px" />
              {on ? (
                <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-ink text-xs font-bold text-paper">
                  {index === 0 ? <Check className="size-3.5" /> : index + 1}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Guidelines() {
  return (
    <aside className="flex gap-3 rounded-2xl bg-sunk p-4 text-sm text-ink-2">
      <ShieldCheck aria-hidden className="size-5 shrink-0 text-pine" />
      <p>
        <span className="font-semibold text-ink">Every post is checked before it goes live.</span> Not allowed: doing
        someone&apos;s assignments or exams (tutoring is fine), alcohol, drugs, weapons, or anything illegal.
      </p>
    </aside>
  )
}

export function PostSuccess({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-2 pt-10 text-center">
      <SuccessBurst show title={title} body={body} />
      <div className="flex gap-3">
        <Button asChild>
          <Link href={href}>{cta}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/home">Back home</Link>
        </Button>
      </div>
    </div>
  )
}
