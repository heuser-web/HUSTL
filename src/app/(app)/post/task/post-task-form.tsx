"use client"

import { useState } from "react"
import { toast } from "sonner"
import { AlertTriangle, Mic, Sparkles, Wand2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ChoiceChips, Field, Guidelines, PostSuccess } from "@/components/demo/post-parts"
import { TASK_CATEGORIES, URGENCIES, type TaskCategory, type Urgency } from "@/lib/catalog"
import { formatCents, isValidPrice, parseDollars } from "@/lib/money"
import { LANDMARKS, moderate, parseTaskSentence, suggestPrice } from "@/demo/parse-task"

const EXAMPLE =
  "need someone to help me move a couch from Argenta Hall to an apartment off Virginia St tomorrow around 3, I'll pay 40"

interface Recognition {
  lang: string
  interimResults: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
}
type RecognitionCtor = new () => Recognition

function getRecognition(): RecognitionCtor | null {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function PostTaskForm() {
  const [prompt, setPrompt] = useState("")
  const [filling, setFilling] = useState(false)
  const [filled, setFilled] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState<TaskCategory>("moving")
  const [pay, setPay] = useState("")
  const [urgency, setUrgency] = useState<Urgency>("today")
  const [when, setWhen] = useState("")
  const [place, setPlace] = useState<string>(LANDMARKS[0])
  const [dropoff, setDropoff] = useState("")
  const [posted, setPosted] = useState(false)
  const [blocked, setBlocked] = useState<string | null>(null)
  const [listening, setListening] = useState(false)

  function dictate() {
    const Ctor = getRecognition()
    if (!Ctor) {
      toast("Dictation isn't available in this browser. Try Chrome or Safari, or just type.")
      return
    }
    const rec = new Ctor()
    rec.lang = "en-US"
    rec.interimResults = false
    rec.onresult = (e) => setPrompt(Array.from(e.results, (r) => r[0]?.transcript ?? "").join(" "))
    rec.onerror = () => toast.error("Couldn't hear that. Try again or type it.")
    rec.onend = () => setListening(false)
    setListening(true)
    rec.start()
  }

  const suggestion = suggestPrice(category)
  const payCents = parseDollars(pay)
  const payValid = payCents !== null && isValidPrice(payCents)
  const canPost = title.trim().length >= 6 && payValid

  function fill(text: string) {
    if (!text.trim()) return
    setFilling(true)
    window.setTimeout(() => {
      const t = parseTaskSentence(text)
      setTitle(t.title)
      setDescription(t.description)
      setCategory(t.category)
      setPay(t.priceCents ? formatCents(t.priceCents) : "")
      setUrgency(t.urgency)
      setWhen(t.when)
      if (t.place) setPlace(t.place)
      setDropoff(t.dropoff ?? "")
      setFilling(false)
      setFilled(true)
      setBlocked(moderate(text))
    }, 900)
  }

  if (posted) {
    return (
      <PostSuccess
        title="Posted"
        body="It's live in the UNR feed. We pinged 6 students who usually take jobs like this."
        href="/home"
        cta="See it in the feed"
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
          if (problem) {
            setBlocked(problem)
            return
          }
          if (canPost) setPosted(true)
        }}
      >
        <section className="flex flex-col gap-3 rounded-card bg-card p-5 ring-1 ring-rule sm:p-6">
          <label htmlFor="task-prompt" className="flex items-center gap-2 font-semibold text-ink">
            <Sparkles aria-hidden className="size-4 text-ember" />
            Just say what you need
          </label>
          <Textarea
            id="task-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={EXAMPLE}
            className="min-h-24 bg-paper"
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" onClick={() => fill(prompt || EXAMPLE)} disabled={filling}>
              <Wand2 /> {filling ? "Filling it in…" : "Fill it in for me"}
            </Button>
            {!prompt ? (
              <Button type="button" variant="ghost" onClick={() => setPrompt(EXAMPLE)}>
                Use the example
              </Button>
            ) : null}
            <Button
              type="button"
              variant={listening ? "ember" : "ghost"}
              size="icon"
              onClick={dictate}
              aria-pressed={listening}
              aria-label={listening ? "Listening" : "Speak instead (uses your browser's dictation)"}
            >
              <Mic />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Demo: filled in by a simple on-device parser. The real app uses Claude, and you always review before
            posting.
          </p>
        </section>

        {filling ? (
          <div role="status" aria-live="polite" className="flex flex-col gap-4">
            <span className="sr-only">Filling in your post</span>
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <div className="flex gap-2">
              <Skeleton className="h-11 w-24 rounded-full" />
              <Skeleton className="h-11 w-24 rounded-full" />
              <Skeleton className="h-11 w-24 rounded-full" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filled ? (
              <p className="rounded-xl bg-pine-soft px-4 py-3 text-sm text-pine">
                Filled in from your sentence. Check everything, then post.
              </p>
            ) : null}
            <Field id="task-title" label="Title">
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Help moving a couch"
              />
            </Field>
            <Field id="task-desc" label="Details">
              <Textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="How heavy, how far, anything they should know."
              />
            </Field>
            <ChoiceChips label="Category" options={TASK_CATEGORIES} value={category} onChange={setCategory} />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="task-pay" label="Pay" hint={suggestion?.label}>
                <Input
                  id="task-pay"
                  inputMode="decimal"
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  placeholder="$40"
                  aria-invalid={pay && !payValid ? true : undefined}
                />
              </Field>
              <Field id="task-when" label="When">
                <Input
                  id="task-when"
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                  placeholder="Tomorrow, around 3 PM"
                />
              </Field>
            </div>
            <ChoiceChips label="How soon" options={URGENCIES} value={urgency} onChange={setUrgency} />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="task-place" label="Pickup spot" hint="Pick a campus landmark. Never your address.">
                <select
                  id="task-place"
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  className="h-12 rounded-xl border border-rule-strong bg-card px-4 text-base text-ink"
                >
                  {LANDMARKS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </Field>
              <Field
                id="task-dropoff"
                label="Drop-off (optional)"
                hint="Shown as a general area. Share specifics in chat."
              >
                <Input
                  id="task-dropoff"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  placeholder="Off Virginia St"
                />
              </Field>
            </div>
            {blocked ? (
              <p role="alert" className="flex gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
                <AlertTriangle aria-hidden className="size-4 shrink-0" />
                {blocked} Edit your post to continue.
              </p>
            ) : null}
            <Button type="submit" size="lg" disabled={!canPost}>
              Post task{payValid && payCents ? ` for ${formatCents(payCents)}` : ""}
            </Button>
          </div>
        )}
      </form>
      <div className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
        <Guidelines />
        <div className="rounded-2xl bg-card p-5 text-sm text-ink-2 ring-1 ring-rule">
          <p className="font-semibold text-ink">How payment works</p>
          <p className="mt-1.5 leading-relaxed">
            Nothing is charged when you post. You pay when someone accepts, and HUSTL holds the money until you confirm
            the job is done.
          </p>
        </div>
      </div>
    </div>
  )
}
