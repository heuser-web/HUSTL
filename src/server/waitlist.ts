"use server"

import { hasSupabaseEnv } from "@/lib/env"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { waitlistSchema } from "@/lib/validation/waitlist"

export type WaitlistState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<"email" | "schoolName", string>> }

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const parsed = waitlistSchema.safeParse({
    email: formData.get("email"),
    schoolName: formData.get("schoolName"),
  })
  if (!parsed.success) {
    const fieldErrors: Partial<Record<"email" | "schoolName", string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if ((key === "email" || key === "schoolName") && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: "error", message: "fix the highlighted fields", fieldErrors }
  }

  if (!hasSupabaseEnv()) {
    return { status: "error", message: "the waitlist is down for a sec. try again soon." }
  }

  const supabase = await createSupabaseServerClient()
  // join_waitlist() is the only way in: it never reveals whether an email was
  // already on the list, and nobody can read the list through the API.
  const { error } = await supabase.rpc("join_waitlist", {
    p_email: parsed.data.email,
    p_school_name: parsed.data.schoolName,
    p_source: "landing",
  })
  if (error) {
    return { status: "error", message: "couldn't save that. try again in a minute." }
  }
  return {
    status: "success",
    message: `you're on the list. we'll hit you up when HUSTL lands at ${parsed.data.schoolName}.`,
  }
}
