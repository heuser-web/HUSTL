/**
 * All HUSTL money math lives here, in integer cents.
 *
 * Rules:
 * - Amounts are non-negative safe integers of cents. Floats never touch money.
 * - The service fee is charged to the buyer/poster on top of the listed price.
 *   Providers keep 100% of their listed price.
 * - The fee rate is per campus, in basis points (800 bps = 8%), with an optional
 *   per-campus minimum fee.
 * - Fee rounding is half-up to the nearest cent.
 */

export const MIN_PRICE_CENTS = 100 // $1. Stripe's floor is $0.50 per charge.
export const MAX_PRICE_CENTS = 250_000 // $2,500. Anything bigger is not a campus gig.
export const DEFAULT_FEE_BPS = 800

export interface FeeConfig {
  /** Basis points: 800 = 8%. */
  feeBps: number
  /** Minimum fee in cents (0 = no floor). */
  minFeeCents: number
}

export interface Quote {
  /** The listed price: what the provider/seller/tasker receives. */
  amountCents: number
  /** HUSTL service fee charged to the buyer/poster. */
  feeCents: number
  /** What the buyer/poster pays: amount + fee. */
  totalCents: number
  /** What the provider receives on release. Always equals amountCents. */
  payoutCents: number
}

export class MoneyError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "MoneyError"
  }
}

export function isCents(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
}

export function assertCents(value: unknown, label = "amount"): asserts value is number {
  if (!isCents(value)) {
    throw new MoneyError(`${label} must be a non-negative integer number of cents, got ${String(value)}`)
  }
}

function assertFeeConfig(config: FeeConfig): void {
  if (!Number.isInteger(config.feeBps) || config.feeBps < 0 || config.feeBps > 5_000) {
    throw new MoneyError(`feeBps must be an integer between 0 and 5000, got ${config.feeBps}`)
  }
  assertCents(config.minFeeCents, "minFeeCents")
}

/** Half-up division of non-negative integers: round(a / b). */
function divRoundHalfUp(a: number, b: number): number {
  return Math.floor((a * 2 + b) / (b * 2))
}

/** The HUSTL service fee for a listed price. */
export function calcFee(amountCents: number, config: FeeConfig): number {
  assertCents(amountCents)
  assertFeeConfig(config)
  if (amountCents === 0) return 0
  const pct = divRoundHalfUp(amountCents * config.feeBps, 10_000)
  return Math.max(pct, config.minFeeCents)
}

/** Full breakdown for a listed price. */
export function quote(amountCents: number, config: FeeConfig): Quote {
  const feeCents = calcFee(amountCents, config)
  return {
    amountCents,
    feeCents,
    totalCents: amountCents + feeCents,
    payoutCents: amountCents,
  }
}

/** Is this a price we accept on a post, offer or listing? */
export function isValidPrice(amountCents: number): boolean {
  return isCents(amountCents) && amountCents >= MIN_PRICE_CENTS && amountCents <= MAX_PRICE_CENTS
}

const DOLLAR_PATTERN = /^\$?\s*(\d{1,7})(?:\.(\d{1,2}))?$/

/**
 * Parse user input like "40", "$40", "40.5", "$1,250.00" into cents.
 * Returns null for anything that is not a plain non-negative dollar amount.
 * Uses string math so "0.1 + 0.2" style float errors cannot happen.
 */
export function parseDollars(input: string): number | null {
  const cleaned = input.trim().replace(/,/g, "")
  const match = DOLLAR_PATTERN.exec(cleaned)
  if (!match) return null
  const dollars = Number(match[1])
  const fraction = (match[2] ?? "").padEnd(2, "0")
  const cents = dollars * 100 + Number(fraction)
  return Number.isSafeInteger(cents) ? cents : null
}

/** Convert whole dollars (e.g. from an AI-parsed "I'll pay 40") to cents. */
export function dollarsToCents(dollars: number): number {
  if (!Number.isFinite(dollars) || dollars < 0) {
    throw new MoneyError(`dollars must be a finite non-negative number, got ${dollars}`)
  }
  // Round to the nearest cent from the decimal string, not the float.
  const parsed = parseDollars(dollars.toFixed(2))
  if (parsed === null) throw new MoneyError(`cannot represent ${dollars} as cents`)
  return parsed
}

/**
 * "$40" for whole dollars, "$40.50" otherwise.
 * Pass { cents: "always" } for receipts where every line shows cents.
 */
export function formatCents(amountCents: number, options: { cents?: "auto" | "always" } = {}): string {
  assertCents(amountCents)
  const dollars = Math.floor(amountCents / 100)
  const rem = amountCents % 100
  const whole = dollars.toLocaleString("en-US")
  if (rem === 0 && options.cents !== "always") return `$${whole}`
  return `$${whole}.${String(rem).padStart(2, "0")}`
}

/** "$25–35" style range used by price suggestions. */
export function formatCentsRange(lowCents: number, highCents: number): string {
  assertCents(lowCents, "low")
  assertCents(highCents, "high")
  if (lowCents > highCents) throw new MoneyError("low must not exceed high")
  const low = formatCents(lowCents)
  if (lowCents === highCents) return low
  return `${low}–${formatCents(highCents).slice(1)}`
}

/** Round to the nearest whole dollar, in cents. Used for friendly suggestions. */
export function roundToDollar(amountCents: number): number {
  assertCents(amountCents)
  return divRoundHalfUp(amountCents, 100) * 100
}

/** Sum a list of cent amounts, validating each. */
export function sumCents(values: readonly number[]): number {
  let total = 0
  for (const v of values) {
    assertCents(v)
    total += v
  }
  if (!Number.isSafeInteger(total)) throw new MoneyError("sum overflowed")
  return total
}

/** Convert a percent (8, 7.5) to basis points (800, 750). */
export function percentToBps(percent: number): number {
  const bps = Math.round(percent * 100)
  if (!Number.isInteger(bps) || bps < 0 || bps > 5_000) {
    throw new MoneyError(`fee percent must be between 0 and 50, got ${percent}`)
  }
  return bps
}

/** "8%" or "7.5%" from basis points. */
export function formatBps(bps: number): string {
  return `${Number((bps / 100).toFixed(2))}%`
}
