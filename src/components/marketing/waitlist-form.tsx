"use client"

import { useActionState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { waitlistSchema, type WaitlistInput } from "@/lib/validation/waitlist"
import { joinWaitlist, type WaitlistState } from "@/server/waitlist"

export function WaitlistForm({ defaultEmail = "" }: { defaultEmail?: string }) {
  const [state, formAction] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" })
  const [pending, startTransition] = useTransition()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { email: defaultEmail, schoolName: "" },
    mode: "onTouched",
  })

  if (state.status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-3xl bg-lime/10 p-5 ring-1 ring-lime/40">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-bg">
          <Check aria-hidden className="size-5" strokeWidth={3} />
        </span>
        <p className="font-semibold">{state.message}</p>
      </div>
    )
  }

  const serverErrors = state.status === "error" ? state.fieldErrors : undefined
  const emailError = errors.email?.message ?? serverErrors?.email
  const schoolError = errors.schoolName?.message ?? serverErrors?.schoolName

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        // Validate on the client first; only valid input reaches the Server Action.
        const form = event.currentTarget
        void handleSubmit(() => {
          startTransition(() => formAction(new FormData(form)))
        })(event)
      }}
      noValidate
      className="flex flex-col gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="wl-email">your email</Label>
          <Input
            id="wl-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@school.edu"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "wl-email-error" : undefined}
            {...register("email")}
          />
          {emailError ? (
            <p id="wl-email-error" className="text-sm text-danger">
              {emailError}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="wl-school">your school</Label>
          <Input
            id="wl-school"
            autoComplete="organization"
            placeholder="e.g. Boise State"
            aria-invalid={schoolError ? true : undefined}
            aria-describedby={schoolError ? "wl-school-error" : undefined}
            {...register("schoolName")}
          />
          {schoolError ? (
            <p id="wl-school-error" className="text-sm text-danger">
              {schoolError}
            </p>
          ) : null}
        </div>
      </div>
      {state.status === "error" && !serverErrors ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-fit">
        {pending ? "adding you…" : "put me on the list"}
      </Button>
    </form>
  )
}
