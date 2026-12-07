"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Hand, Sparkles, Zap } from "lucide-react"
import { cn } from "cn"
import { UserAvatar } from "@/components/brand/user-avatar"
import { WaitlistForm } from "@/components/marketing/waitlist-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { emailBelongsTo } from "@/lib/campus-domain"

type Step = "email" | "code" | "name" | "school" | "intent" | "waitlist"
const ORDER: Step[] = ["email", "code", "name", "school", "intent"]
const YEARS = ["Freshman", "Sophomore", "Junior", "Senior", "Grad"] as const
const INTENTS = [
  { key: "need_help", label: "I need help", body: "Post tasks, book people, buy stuff.", icon: Hand },
  { key: "earn", label: "I want to earn", body: "Take gigs, sell skills, sell stuff.", icon: Zap },
  { key: "both", label: "Both", body: "The full hustle.", icon: Sparkles },
] as const

export function SignInFlow() {
  const router = useRouter()
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState<string | null>(null)
  const [code, setCode] = useState("")
  const [name, setName] = useState("")
  const [year, setYear] = useState<(typeof YEARS)[number] | null>(null)
  const [major, setMajor] = useState("")
  const [intent, setIntent] = useState<(typeof INTENTS)[number]["key"]>("both")

  const progress = ORDER.indexOf(step)

  function next(to: Step) {
    setStep(to)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      {progress > 0 ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStep(ORDER[progress - 1]!)}
            className="grid size-11 place-items-center rounded-full hover:bg-sunk"
            aria-label="Back"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div
            className="flex flex-1 gap-1.5"
            aria-label={`Step ${progress + 1} of ${ORDER.length}`}
            role="progressbar"
            aria-valuenow={progress + 1}
            aria-valuemin={1}
            aria-valuemax={ORDER.length}
          >
            {ORDER.map((s, i) => (
              <span key={s} className={cn("h-1 flex-1 rounded-full", i <= progress ? "bg-ink" : "bg-rule")} />
            ))}
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="flex flex-col gap-6"
        >
          {step === "email" ? (
            <form
              className="flex flex-col gap-6"
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email.trim())) {
                  setEmailError("That email doesn't look right.")
                  return
                }
                setEmailError(null)
                next(emailBelongsTo(email, ["unr.edu"]) ? "code" : "waitlist")
              }}
            >
              <div>
                <h1 className="font-display text-5xl text-ink">
                  Get in with your <em className="text-ember">.edu</em>
                </h1>
                <p className="mt-3 text-ink-2">We&apos;ll send a 6-digit code. No passwords to remember.</p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="signin-email">School email</Label>
                <Input
                  id="signin-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@unr.edu"
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={emailError ? "signin-email-error" : "signin-email-hint"}
                />
                {emailError ? (
                  <p id="signin-email-error" className="text-sm text-danger">
                    {emailError}
                  </p>
                ) : (
                  <p id="signin-email-hint" className="text-xs text-muted-foreground">
                    Demo: any @unr.edu address works. Try a gmail.com one to see the waitlist.
                  </p>
                )}
              </div>
              <Button type="submit" size="lg">
                Send my code <ArrowRight />
              </Button>
            </form>
          ) : null}

          {step === "code" ? (
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault()
                if (code.length === 6) next("name")
              }}
            >
              <div>
                <h1 className="font-display text-5xl text-ink">Check your inbox</h1>
                <p className="mt-3 text-ink-2">
                  We sent a code to <span className="font-semibold text-ink">{email.trim()}</span>.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="signin-code">6-digit code</Label>
                <Input
                  id="signin-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoFocus
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="••••••"
                  className="h-16 text-center font-mono text-3xl tracking-[0.5em]"
                  aria-describedby="signin-code-hint"
                />
                <p id="signin-code-hint" className="text-xs text-muted-foreground">
                  Demo: any 6 digits work. The email also has a magic link if you&apos;d rather tap.
                </p>
              </div>
              <Button type="submit" size="lg" disabled={code.length !== 6}>
                Verify
              </Button>
            </form>
          ) : null}

          {step === "name" ? (
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault()
                if (name.trim().length >= 2) next("school")
              }}
            >
              <div>
                <p className="label-caps text-pine">Verified · University of Nevada, Reno</p>
                <h1 className="font-display mt-3 text-5xl text-ink">What should people call you?</h1>
              </div>
              <div className="flex items-center gap-4">
                <UserAvatar name={name.trim() || "?"} size={72} />
                <p className="text-sm text-ink-2">Add a photo later from your profile. Until then, you get initials.</p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="signin-name">Name</Label>
                <Input
                  id="signin-name"
                  autoComplete="name"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Moreno"
                />
              </div>
              <Button type="submit" size="lg" disabled={name.trim().length < 2}>
                Continue
              </Button>
            </form>
          ) : null}

          {step === "school" ? (
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault()
                next("intent")
              }}
            >
              <div>
                <h1 className="font-display text-5xl text-ink">Year and major</h1>
                <p className="mt-3 text-ink-2">Optional. It helps tutors and classmates find you.</p>
              </div>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-ink">Year</legend>
                <div className="flex flex-wrap gap-2">
                  {YEARS.map((y) => (
                    <button
                      key={y}
                      type="button"
                      aria-pressed={year === y}
                      onClick={() => setYear(year === y ? null : y)}
                      className={cn(
                        "h-11 rounded-full px-4 text-sm font-medium",
                        year === y ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-rule",
                      )}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-col gap-2">
                <Label htmlFor="signin-major">Major</Label>
                <Input
                  id="signin-major"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder="Marketing"
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" size="lg" className="flex-1">
                  Continue
                </Button>
                <Button type="button" size="lg" variant="ghost" onClick={() => next("intent")}>
                  Skip
                </Button>
              </div>
            </form>
          ) : null}

          {step === "intent" ? (
            <div className="flex flex-col gap-6">
              <div>
                <h1 className="font-display text-5xl text-ink">What brings you here?</h1>
                <p className="mt-3 text-ink-2">
                  We&apos;ll set up your feed around it. You can do everything either way.
                </p>
              </div>
              <div role="radiogroup" aria-label="What brings you here" className="flex flex-col gap-2">
                {INTENTS.map((o) => (
                  <button
                    key={o.key}
                    type="button"
                    role="radio"
                    aria-checked={intent === o.key}
                    onClick={() => setIntent(o.key)}
                    className={cn(
                      "flex min-h-18 items-center gap-4 rounded-2xl p-4 text-left ring-1 transition",
                      intent === o.key
                        ? "bg-ink text-paper ring-ink"
                        : "bg-card text-ink ring-rule hover:ring-rule-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-xl",
                        intent === o.key
                          ? "bg-paper/15"
                          : o.key === "need_help"
                            ? "bg-ember-soft text-ember"
                            : "bg-pine-soft text-pine",
                      )}
                    >
                      <o.icon aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{o.label}</span>
                      <span className={cn("block text-sm", intent === o.key ? "text-paper/80" : "text-ink-2")}>
                        {o.body}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <Button size="lg" onClick={() => router.push("/home")}>
                Take me to campus <ArrowRight />
              </Button>
            </div>
          ) : null}

          {step === "waitlist" ? (
            <div className="flex flex-col gap-6">
              <div>
                <p className="label-caps text-ember">Not yet</p>
                <h1 className="font-display mt-3 text-5xl text-ink">HUSTL isn&apos;t at your school yet.</h1>
                <p className="mt-3 text-ink-2">
                  Right now it&apos;s only open to University of Nevada, Reno students. Join the waitlist and we&apos;ll
                  email you when we open at your campus.
                </p>
              </div>
              <WaitlistForm defaultEmail={email.trim()} />
              <button
                type="button"
                onClick={() => setStep("email")}
                className="w-fit text-sm font-medium text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink"
              >
                Use a different email
              </button>
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
