"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChoiceChips, Field, Guidelines, PhotoPicker, PostSuccess } from "@/components/demo/post-parts"
import { CONDITIONS, LISTING_CATEGORIES, type Condition, type ListingCategory } from "@/lib/catalog"
import { formatCents, isValidPrice, parseDollars } from "@/lib/money"
import { LANDMARKS, moderate } from "@/demo/parse-task"
import type { PhotoKey } from "@/demo/photos"

const SAMPLE_PHOTOS: PhotoKey[] = [
  "listing-mini-fridge",
  "listing-textbooks",
  "listing-monitor",
  "listing-lamp",
  "listing-bike",
  "listing-loveseat",
  "listing-calculator",
  "listing-headphones",
  "listing-hoodie",
  "listing-office-chair",
  "listing-guitar",
  "listing-tickets",
]

export function PostListingForm() {
  const [photos, setPhotos] = useState<PhotoKey[]>(["listing-textbooks"])
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState<ListingCategory>("textbooks")
  const [condition, setCondition] = useState<Condition>("good")
  const [course, setCourse] = useState("")
  const [meetup, setMeetup] = useState<string>("Joe Crowley Student Union")
  const [cash, setCash] = useState(true)
  const [description, setDescription] = useState("")
  const [done, setDone] = useState(false)
  const [blocked, setBlocked] = useState<string | null>(null)
  const cents = parseDollars(price)
  const valid = title.trim().length >= 3 && cents !== null && isValidPrice(cents) && photos.length > 0

  if (done) {
    return (
      <PostSuccess
        title="Listed"
        body={`It's on the UNR Market${course ? ` and searchable by ${course.toUpperCase()}` : ""}. Offers land in your inbox.`}
        href="/home"
        cta="See the market"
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
        <PhotoPicker
          options={SAMPLE_PHOTOS}
          selected={photos}
          onToggle={(p) => setPhotos((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]))}
        />
        <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr]">
          <Field id="lst-title" label="Title">
            <Input
              id="lst-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Chemistry textbook, current edition"
            />
          </Field>
          <Field id="lst-price" label="Price">
            <Input
              id="lst-price"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$35"
            />
          </Field>
        </div>
        <ChoiceChips label="Category" options={LISTING_CATEGORIES} value={category} onChange={setCategory} />
        {category === "textbooks" ? (
          <Field id="lst-course" label="Course code" hint="So people can search for it, like CHEM 121.">
            <Input id="lst-course" value={course} onChange={(e) => setCourse(e.target.value)} placeholder="CHEM 121" />
          </Field>
        ) : null}
        <ChoiceChips label="Condition" options={CONDITIONS} value={condition} onChange={setCondition} />
        <Field id="lst-desc" label="Description">
          <Textarea
            id="lst-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Anything a buyer should know."
          />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="lst-meetup" label="Suggested meetup spot">
            <select
              id="lst-meetup"
              value={meetup}
              onChange={(e) => setMeetup(e.target.value)}
              className="h-12 rounded-xl border border-rule-strong bg-card px-4 text-base text-ink"
            >
              {LANDMARKS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
          <div className="flex min-h-12 items-center gap-3 self-end">
            <Checkbox id="lst-cash" checked={cash} onCheckedChange={(v) => setCash(v === true)} />
            <Label htmlFor="lst-cash">Also accept cash at meetup</Label>
          </div>
        </div>
        {blocked ? (
          <p role="alert" className="flex gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            <AlertTriangle aria-hidden className="size-4 shrink-0" />
            {blocked}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={!valid}>
          List it{cents && isValidPrice(cents) ? ` for ${formatCents(cents)}` : ""}
        </Button>
      </form>
      <div className="lg:sticky lg:top-6 lg:self-start">
        <Guidelines />
      </div>
    </div>
  )
}
