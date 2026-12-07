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
    return { status: "error", message: "Fix the highlighted fields.", fieldErrors }
  }

  if (!hasSupabaseEnv()) {
    // Demo mode: no database is connected, so be honest that nothing was stored.
    return {
      status: "success",
      message: `This is the demo, so nothing was saved. In the real app you'd now be on the list for ${parsed.data.schoolName}.`,
    }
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
    return { status: "error", message: "Couldn't save that. Try again in a minute." }
  }
  return {
    status: "success",
    message: `You're on the list. We'll email you when HUSTL opens at ${parsed.data.schoolName}.`,
  }
}
