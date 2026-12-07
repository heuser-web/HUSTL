import { z } from "zod"

/** Shared by the waitlist form (client) and its Server Action. */
export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "that email is too long")
    .pipe(z.email({ message: "that email doesn't look right" })),
  schoolName: z.string().trim().min(2, "what school are you at?").max(120, "keep it under 120 characters"),
})

export type WaitlistInput = z.infer<typeof waitlistSchema>
