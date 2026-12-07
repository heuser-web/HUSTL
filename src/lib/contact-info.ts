/**
 * Detects contact details and off-platform payment in chat messages, so the UI
 * can show a gentle "keep it on HUSTL" nudge. Detection never blocks a message.
 */

export type ContactKind = "phone" | "email" | "payment_app" | "social_handle"

const PATTERNS: { kind: ContactKind; re: RegExp }[] = [
  // 775-555-0142, (775) 555 0142, +1 775.555.0142, 7755550142
  { kind: "phone", re: /(?<!\d)(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}(?!\d)/ },
  { kind: "email", re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
  { kind: "payment_app", re: /\b(?:venmo|cash ?app|zelle|paypal)\b|(?:^|\s)\$[a-z][a-z0-9_-]{2,}/i },
  {
    kind: "social_handle",
    re: /\b(?:snap(?:chat)?|insta(?:gram)?|ig|telegram|whatsapp)\b[^\n]{0,12}@?[a-z0-9._]{3,}/i,
  },
]

export function detectContactInfo(text: string): ContactKind[] {
  const found = new Set<ContactKind>()
  for (const { kind, re } of PATTERNS) if (re.test(text)) found.add(kind)
  return [...found]
}

export function contactNudge(kinds: ContactKind[]): string | null {
  if (kinds.length === 0) return null
  if (kinds.includes("payment_app")) {
    return "Paying outside HUSTL means no held payment and no refunds if something goes wrong. Keep it on HUSTL for your protection."
  }
  return "No need to share numbers or handles. Keep it on HUSTL for your protection."
}
