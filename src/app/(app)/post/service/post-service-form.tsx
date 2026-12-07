"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ChoiceChips, Field, Guidelines, PhotoPicker, PostSuccess } from "@/components/demo/post-parts"
import { PRICE_TYPES, SERVICE_CATEGORIES, type PriceType, type ServiceCategory } from "@/lib/catalog"
import { formatCents, isValidPrice, parseDollars } from "@/lib/money"
import { moderate } from "@/demo/parse-task"
import type { PhotoKey } from "@/demo/photos"

const SAMPLE_PHOTOS: PhotoKey[] = [
  "service-barber-chair",
  "service-barber-tools",
  "service-makeup-brushes",
  "service-camera-rangefinder",
  "service-design-mark",
  "service-notes",
  "service-dumbbells",
  "campus-kc-facade",
  "campus-student-union",
  "service-makeup-palette",
  "service-design-popart",
  "service-notebook",
]
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const BLOCKS = ["Morning", "Afternoon", "Evening"]

export function PostServiceForm() {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<ServiceCategory>("hair_beauty")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [priceType, setPriceType] = useState<PriceType>("fixed")
  const [photos, setPhotos] = useState<PhotoKey[]>(["service-barber-chair"])
  const [slots, setSlots] = useState<Set<string>>(new Set(["Tue-Evening", "Thu-Evening", "Sat-Afternoon"]))
  const [done, setDone] = useState(false)
  const [blocked, setBlocked] = useState<string | null>(null)
  const cents = parseDollars(price)
  const valid = title.trim().length >= 4 && cents !== null && isValidPrice(cents) && photos.length > 0

  if (done) {
    return (
      <PostSuccess
        title="You're open for business"
        body="Your service is live on the UNR Services tab. Requests show up in your inbox."
        href="/profile"
        cta="See your storefront"
      />
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          const problem = moderate(`${title} ${description}`)
          if (problem) return setBlocked(problem)
          if (valid) setDone(true)
        }}
      >
        <Field id="svc-title" label="What do you offer?">
          <Input
            id="svc-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Fresh fades in Argenta"
          />
        </Field>
        <ChoiceChips label="Category" options={SERVICE_CATEGORIES} value={category} onChange={setCategory} />
        <Field id="svc-desc" label="Describe it">
          <Textarea
            id="svc-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's included, how long it takes, where it happens."
          />
        </Field>
        <PhotoPicker
          options={SAMPLE_PHOTOS}
          selected={photos}
          onToggle={(p) => setPhotos((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]))}
        />
        <div className="grid gap-6 sm:grid-cols-[1fr_1.4fr]">
          <Field id="svc-price" label="Price" hint="You keep all of it. The buyer pays the 8% fee.">
            <Input
              id="svc-price"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$20"
            />
          </Field>
          <ChoiceChips label="Pricing" options={PRICE_TYPES} value={priceType} onChange={setPriceType} />
        </div>
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-ink">Weekly availability</legend>
          <p className="mb-3 text-xs text-muted-foreground">Tap the blocks you&apos;re usually free.</p>
          <div className="grid grid-cols-[4.5rem_repeat(7,1fr)] gap-1.5 text-xs">
            <span />
            {DAYS.map((d) => (
              <span key={d} className="text-center font-semibold text-muted-foreground">
                {d}
              </span>
            ))}
            {BLOCKS.map((b) => (
              <div key={b} className="contents">
                <span className="self-center font-medium text-ink-2">{b}</span>
                {DAYS.map((d) => {
                  const key = `${d}-${b}`
                  const on = slots.has(key)
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${d} ${b.toLowerCase()}`}
                      onClick={() =>
                        setSlots((cur) => {
                          const next = new Set(cur)
                          if (next.has(key)) next.delete(key)
                          else next.add(key)
                          return next
                        })
                      }
                      className={cn(
                        "h-11 rounded-lg transition-colors",
                        on ? "bg-pine" : "bg-card ring-1 ring-rule hover:ring-ink",
                      )}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </fieldset>
        {blocked ? (
          <p role="alert" className="flex gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            <AlertTriangle aria-hidden className="size-4 shrink-0" />
            {blocked}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={!valid}>
          Publish service{cents && isValidPrice(cents) ? ` at ${formatCents(cents)}` : ""}
        </Button>
      </form>
      <div className="lg:sticky lg:top-6 lg:self-start">
        <Guidelines />
      </div>
    </div>
  )
}
