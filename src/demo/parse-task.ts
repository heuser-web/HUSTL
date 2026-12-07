/**
 * Demo stand-in for AI posting: a small rule-based parser that turns a
 * sentence into task fields. The production app does this with Claude
 * (structured output). Kept deterministic so the demo works offline.
 */
import type { TaskCategory, Urgency } from "@/lib/catalog"
import { dollarsToCents, formatCentsRange, roundToDollar } from "@/lib/money"
import { TASKS } from "./data"

export const LANDMARKS = [
  "Argenta Hall",
  "Canada Hall",
  "Nye Hall",
  "Peavine Hall",
  "Great Basin Hall",
  "Joe Crowley Student Union",
  "Knowledge Center",
  "The Quad",
  "Lawlor Events Center",
  "E.L. Wiegand Fitness Center",
  "Pennington Student Achievement Center",
  "Manzanita Lake",
] as const

const LANDMARK_ALIASES: [RegExp, (typeof LANDMARKS)[number]][] = [
  [/argenta/i, "Argenta Hall"],
  [/canada hall/i, "Canada Hall"],
  [/\bnye\b/i, "Nye Hall"],
  [/peavine/i, "Peavine Hall"],
  [/great basin/i, "Great Basin Hall"],
  [/student union|\bthe joe\b/i, "Joe Crowley Student Union"],
  [/knowledge center|\bkc\b|library/i, "Knowledge Center"],
  [/\bquad\b/i, "The Quad"],
  [/lawlor/i, "Lawlor Events Center"],
  [/wiegand|\bgym\b/i, "E.L. Wiegand Fitness Center"],
  [/pennington/i, "Pennington Student Achievement Center"],
  [/manzanita/i, "Manzanita Lake"],
]

const CATEGORY_WORDS: [RegExp, TaskCategory][] = [
  [/\b(couch|sofa|move|moving|boxes|furniture|haul|truck|dresser|bed frame)\b/i, "moving"],
  [/\b(ride|airport|rno|drive me|pick me up|lift to)\b/i, "rides"],
  [/\b(food|order|takeout|coffee|lunch|dinner|chipotle|starbucks)\b/i, "food_runs"],
  [/\b(laptop|wifi|wi-fi|printer|computer|phone|tech|keyboard)\b/i, "tech_help"],
  [/\b(clean|cleaning|vacuum|move-out)\b/i, "cleaning"],
  [/\b(grocer\w*|errand|package|pick up|line|return)\b/i, "errands"],
]

export interface ParsedTask {
  title: string
  description: string
  category: TaskCategory
  priceCents: number | null
  urgency: Urgency
  when: string
  place: string | null
  dropoff: string | null
}

function sentenceCase(s: string) {
  const t = s.trim()
  return t ? t[0]!.toUpperCase() + t.slice(1) : t
}

export function parseTaskSentence(input: string): ParsedTask {
  const text = input.trim().replace(/\s+/g, " ")

  const price =
    /(?:pay|paying|budget(?: is)?|for)\s*\$?\s*(\d{1,4}(?:\.\d{1,2})?)\b|\$(\d{1,4}(?:\.\d{1,2})?)|(\d{1,4})\s*(?:bucks|dollars)/i.exec(
      text,
    )
  const priceCents = price ? dollarsToCents(Number(price[1] ?? price[2] ?? price[3])) : null

  const category = CATEGORY_WORDS.find(([re]) => re.test(text))?.[1] ?? "other"

  const hourMatch = /(?:at|around|by)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(text)
  let timeLabel = ""
  if (hourMatch) {
    const hour = Number(hourMatch[1])
    const minutes = hourMatch[2] ?? "00"
    const meridiem = (hourMatch[3] ?? (hour >= 7 && hour <= 11 ? "am" : "pm")).toUpperCase()
    timeLabel = `${/around/i.test(hourMatch[0]) ? "around " : ""}${hour}:${minutes} ${meridiem}`
  }
  let urgency: Urgency = "this_week"
  let when = "Any time this week"
  if (/\b(asap|right now|now|urgent|immediately)\b/i.test(text)) {
    urgency = "asap"
    when = "Right now"
  } else if (/\btomorrow\b/i.test(text)) {
    urgency = "scheduled"
    when = `Tomorrow${timeLabel ? `, ${timeLabel}` : ""}`
  } else if (/\b(today|tonight)\b/i.test(text)) {
    urgency = "today"
    when = `Today${timeLabel ? `, ${timeLabel}` : ""}`
  } else if (/\b(mon|tues|wednes|thurs|fri|satur|sun)day\b/i.test(text)) {
    urgency = "scheduled"
    const day = /\b(mon|tues|wednes|thurs|fri|satur|sun)day\b/i.exec(text)![0]
    when = `${sentenceCase(day)}${timeLabel ? `, ${timeLabel}` : ""}`
  }

  const place = LANDMARK_ALIASES.find(([re]) => re.test(text))?.[1] ?? null
  const dropoffMatch =
    /\bto\s+((?:an?|the|my)\s[^,]+?)(?=\s+(?:tomorrow|today|tonight|at|around|by|this|on)\b|,|$)/i.exec(text)
  const dropoff = dropoffMatch ? dropoffMatch[1]!.trim() : null

  // Title: the request itself, minus filler, timing and payment.
  const core = text
    .replace(/^(hey|hi|yo)[,!]?\s+/i, "")
    .replace(/^(i\s+)?(really\s+)?need\s+(someone|somebody|a person|help)\s+to\s+/i, "")
    .replace(/^(can|could)\s+(someone|somebody)\s+/i, "")
    .split(/,|\s(?:tomorrow|today|tonight|asap|right now)\b/i)[0]!
  const title = sentenceCase(core.replace(/\s+(?:at|around|by)\s+\d.*$/i, "")).slice(0, 90)

  return {
    title,
    description: sentenceCase(text.endsWith(".") ? text : `${text}.`),
    category,
    priceCents,
    urgency,
    when,
    place,
    dropoff,
  }
}

/** "Suggested: $25–38 based on similar tasks": the middle half of recent prices in the category. */
export function suggestPrice(category: TaskCategory): { lowCents: number; highCents: number; label: string } | null {
  const prices = TASKS.filter((t) => t.category === category)
    .map((t) => t.priceCents)
    .sort((a, b) => a - b)
  if (prices.length === 0) return null
  const at = (p: number) => {
    const i = (prices.length - 1) * p
    const lo = prices[Math.floor(i)]!
    const hi = prices[Math.ceil(i)]!
    return Math.round(lo + (hi - lo) * (i - Math.floor(i)))
  }
  const lowCents = roundToDollar(at(0.25))
  const highCents = Math.max(lowCents, roundToDollar(at(0.75)))
  return { lowCents, highCents, label: `Suggested: ${formatCentsRange(lowCents, highCents)} based on similar tasks` }
}

const PROHIBITED: [RegExp, string][] = [
  [
    /\b(write|do|take|finish)\b.{0,30}\b(my|your|an?)\b.{0,20}\b(essay|exam|quiz|test|homework|assignment|paper)\b|\bsit my\b/i,
    "Doing someone's graded work isn't allowed. Tutoring is fine.",
  ],
  [/\b(vape|weed|cannabis|edibles?|pills?|adderall)\b/i, "Drugs and paraphernalia aren't allowed on HUSTL."],
  [/\b(beer|vodka|alcohol|liquor|booze)\b/i, "Alcohol isn't allowed on HUSTL."],
  [/\b(gun|pistol|knife|taser|ammo)\b/i, "Weapons aren't allowed on HUSTL."],
]

/** Demo moderation: the production app runs a keyword pass and then Claude. */
export function moderate(text: string): string | null {
  return PROHIBITED.find(([re]) => re.test(text))?.[1] ?? null
}
