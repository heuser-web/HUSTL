/**
 * Product vocabulary shared by the UI, validation and (later) the database
 * enums. Keys are stable identifiers; labels are what students see.
 */

export const TASK_CATEGORIES = [
  { key: "moving", label: "Moving", blurb: "couches, boxes, the whole dorm" },
  { key: "rides", label: "Rides", blurb: "airport runs, 5 AM, no judgment" },
  { key: "errands", label: "Errands", blurb: "pickups, drop-offs, lines" },
  { key: "food_runs", label: "Food runs", blurb: "you're hungry, they're nearby" },
  { key: "tech_help", label: "Tech help", blurb: "wifi, laptops, printers" },
  { key: "cleaning", label: "Cleaning", blurb: "move-out, deep clean" },
  { key: "other", label: "Other", blurb: "if it's legal and on campus" },
] as const

export const SERVICE_CATEGORIES = [
  { key: "hair_beauty", label: "Hair & Beauty", blurb: "cuts, braids, makeup" },
  { key: "tutoring", label: "Tutoring", blurb: "the night before the exam" },
  { key: "photography", label: "Photography", blurb: "grad pics, formals, headshots" },
  { key: "design_editing", label: "Design & Editing", blurb: "flyers, video, logos" },
  { key: "fitness", label: "Fitness", blurb: "training plans, gym buddy" },
  { key: "career_help", label: "Career help", blurb: "resumes, mock interviews" },
  { key: "other", label: "Other", blurb: "your skill, your price" },
] as const

export const LISTING_CATEGORIES = [
  { key: "textbooks", label: "Textbooks", blurb: "search by course code" },
  { key: "dorm_furniture", label: "Dorm & Furniture", blurb: "mini-fridges, lamps, rugs" },
  { key: "electronics", label: "Electronics", blurb: "monitors, calculators, speakers" },
  { key: "clothing_merch", label: "Clothing & Merch", blurb: "fits, game-day gear" },
  { key: "tickets", label: "Tickets", blurb: "games, concerts, formals" },
  { key: "other", label: "Other", blurb: "everything else" },
] as const

export const URGENCIES = [
  { key: "asap", label: "ASAP" },
  { key: "today", label: "Today" },
  { key: "this_week", label: "This week" },
  { key: "scheduled", label: "Pick a time" },
] as const

export const CONDITIONS = [
  { key: "new", label: "New" },
  { key: "like_new", label: "Like new" },
  { key: "good", label: "Good" },
  { key: "fair", label: "Fair" },
  { key: "for_parts", label: "For parts" },
] as const

export const PRICE_TYPES = [
  { key: "fixed", label: "Fixed" },
  { key: "hourly", label: "Hourly" },
  { key: "starting_at", label: "Starting at" },
] as const

export const INTENTS = [
  { key: "need_help", label: "Need help", blurb: "post tasks, book people, buy stuff" },
  { key: "earn", label: "Want to earn", blurb: "take gigs, sell skills, sell stuff" },
  { key: "both", label: "Both", blurb: "the full hustle" },
] as const

/**
 * Task lifecycle: open → accepted → in_progress → completed → paid → reviewed,
 * plus cancelled and disputed. `completed` means the tasker marked it done and
 * the 48h auto-release clock is running.
 */
export const TASK_STATUSES = [
  { key: "open", label: "Open", hint: "waiting for a hustler", tone: "lime" },
  { key: "accepted", label: "Locked in", hint: "a hustler said yes", tone: "purple" },
  { key: "in_progress", label: "On it", hint: "work in progress", tone: "purple" },
  { key: "completed", label: "Done?", hint: "confirm to release payment", tone: "warning" },
  { key: "paid", label: "Paid", hint: "money released", tone: "lime" },
  { key: "reviewed", label: "Reviewed", hint: "all wrapped up", tone: "muted" },
  { key: "cancelled", label: "Cancelled", hint: "no charge", tone: "muted" },
  { key: "disputed", label: "Disputed", hint: "a human is looking", tone: "danger" },
] as const

export type TaskCategory = (typeof TASK_CATEGORIES)[number]["key"]
export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]["key"]
export type ListingCategory = (typeof LISTING_CATEGORIES)[number]["key"]
export type Urgency = (typeof URGENCIES)[number]["key"]
export type Condition = (typeof CONDITIONS)[number]["key"]
export type PriceType = (typeof PRICE_TYPES)[number]["key"]
export type Intent = (typeof INTENTS)[number]["key"]
export type TaskStatus = (typeof TASK_STATUSES)[number]["key"]
export type StatusTone = (typeof TASK_STATUSES)[number]["tone"]

type Keyed = readonly { readonly key: string; readonly label: string }[]

export function labelFor<T extends Keyed>(list: T, key: T[number]["key"]): string {
  return list.find((item) => item.key === key)?.label ?? key
}

export function keysOf<T extends Keyed>(list: T): [T[number]["key"], ...T[number]["key"][]] {
  return list.map((item) => item.key) as [T[number]["key"], ...T[number]["key"][]]
}
