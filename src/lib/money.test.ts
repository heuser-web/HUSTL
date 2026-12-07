import { describe, expect, it } from "vitest"
import fc from "fast-check"
import {
  MAX_PRICE_CENTS,
  MIN_PRICE_CENTS,
  MoneyError,
  calcFee,
  dollarsToCents,
  formatBps,
  formatCents,
  formatCentsRange,
  isValidPrice,
  parseDollars,
  percentToBps,
  quote,
  roundToDollar,
  sumCents,
} from "./money"

const EIGHT_PCT = { feeBps: 800, minFeeCents: 0 }

describe("calcFee", () => {
  it("charges 8% on the brief's couch example", () => {
    expect(calcFee(4000, EIGHT_PCT)).toBe(320)
  })

  it("rounds half up to the nearest cent", () => {
    // 8% of $0.06 = 0.48¢ -> 0¢ ; 8% of $0.07 = 0.56¢ -> 1¢
    expect(calcFee(6, EIGHT_PCT)).toBe(0)
    expect(calcFee(7, EIGHT_PCT)).toBe(1)
    // 8% of $10.31 = 82.48¢ -> 82¢ ; 8% of $10.32 = 82.56¢ -> 83¢
    expect(calcFee(1031, EIGHT_PCT)).toBe(82)
    expect(calcFee(1032, EIGHT_PCT)).toBe(83)
    // exact half: 7.5% of $0.10 = 0.75¢ ... use 5% of 10¢ = 0.5¢ -> 1¢
    expect(calcFee(10, { feeBps: 500, minFeeCents: 0 })).toBe(1)
  })

  it("applies the campus minimum fee", () => {
    expect(calcFee(500, { feeBps: 800, minFeeCents: 99 })).toBe(99)
    expect(calcFee(5000, { feeBps: 800, minFeeCents: 99 })).toBe(400)
  })

  it("charges nothing on a zero amount, even with a minimum", () => {
    expect(calcFee(0, { feeBps: 800, minFeeCents: 99 })).toBe(0)
  })

  it("supports a zero-fee campus", () => {
    expect(calcFee(4000, { feeBps: 0, minFeeCents: 0 })).toBe(0)
  })

  it("rejects floats, negatives and bad configs", () => {
    expect(() => calcFee(40.5, EIGHT_PCT)).toThrow(MoneyError)
    expect(() => calcFee(-1, EIGHT_PCT)).toThrow(MoneyError)
    expect(() => calcFee(100, { feeBps: 8.5, minFeeCents: 0 })).toThrow(MoneyError)
    expect(() => calcFee(100, { feeBps: 9000, minFeeCents: 0 })).toThrow(MoneyError)
    expect(() => calcFee(100, { feeBps: 800, minFeeCents: -5 })).toThrow(MoneyError)
  })
})

describe("quote", () => {
  it("poster pays $43.20 and the tasker keeps $40.00", () => {
    expect(quote(4000, EIGHT_PCT)).toEqual({
      amountCents: 4000,
      feeCents: 320,
      totalCents: 4320,
      payoutCents: 4000,
    })
  })

  it("holds its invariants for any valid price and fee config", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: MAX_PRICE_CENTS }),
        fc.integer({ min: 0, max: 5000 }),
        fc.integer({ min: 0, max: 500 }),
        (amount, feeBps, minFeeCents) => {
          const q = quote(amount, { feeBps, minFeeCents })
          expect(Number.isSafeInteger(q.feeCents)).toBe(true)
          expect(q.payoutCents).toBe(amount) // providers keep 100%
          expect(q.totalCents).toBe(q.amountCents + q.feeCents)
          expect(q.feeCents).toBeGreaterThanOrEqual(0)
          if (amount > 0) {
            const exact = (amount * feeBps) / 10_000
            expect(q.feeCents).toBeGreaterThanOrEqual(Math.min(minFeeCents, Math.floor(exact)))
            expect(q.feeCents).toBeLessThanOrEqual(Math.max(minFeeCents, Math.ceil(exact)))
          }
        },
      ),
    )
  })
})

describe("parseDollars", () => {
  it.each([
    ["40", 4000],
    ["$40", 4000],
    ["$ 40", 4000],
    ["40.5", 4050],
    ["40.50", 4050],
    ["0.07", 7],
    ["$1,250.00", 125000],
    ["  12.3 ", 1230],
  ])("parses %s", (input, cents) => {
    expect(parseDollars(input)).toBe(cents)
  })

  it.each(["", "abc", "-5", "40.505", "4e3", "$", "40.", ".50", "1.2.3", "NaN", "Infinity"])("rejects %s", (input) => {
    expect(parseDollars(input)).toBeNull()
  })

  it("round-trips with formatCents", () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 999_999_99 }), (cents) => {
        expect(parseDollars(formatCents(cents, { cents: "always" }))).toBe(cents)
      }),
    )
  })
})

describe("dollarsToCents", () => {
  it("avoids float drift", () => {
    expect(dollarsToCents(0.1 + 0.2)).toBe(30)
    expect(dollarsToCents(40)).toBe(4000)
    expect(dollarsToCents(19.99)).toBe(1999)
  })

  it("rejects negatives and non-finite numbers", () => {
    expect(() => dollarsToCents(-1)).toThrow(MoneyError)
    expect(() => dollarsToCents(Number.NaN)).toThrow(MoneyError)
    expect(() => dollarsToCents(Number.POSITIVE_INFINITY)).toThrow(MoneyError)
  })
})

describe("formatting", () => {
  it("formats whole dollars without cents", () => {
    expect(formatCents(4000)).toBe("$40")
    expect(formatCents(125000)).toBe("$1,250")
    expect(formatCents(0)).toBe("$0")
  })

  it("formats cents when present or requested", () => {
    expect(formatCents(4320)).toBe("$43.20")
    expect(formatCents(7)).toBe("$0.07")
    expect(formatCents(4000, { cents: "always" })).toBe("$40.00")
  })

  it("formats price-suggestion ranges", () => {
    expect(formatCentsRange(2500, 3500)).toBe("$25–35")
    expect(formatCentsRange(2500, 2500)).toBe("$25")
    expect(() => formatCentsRange(3500, 2500)).toThrow(MoneyError)
  })

  it("formats fee rates", () => {
    expect(formatBps(800)).toBe("8%")
    expect(formatBps(750)).toBe("7.5%")
    expect(percentToBps(8)).toBe(800)
    expect(percentToBps(7.5)).toBe(750)
    expect(() => percentToBps(60)).toThrow(MoneyError)
  })
})

describe("helpers", () => {
  it("validates price bounds", () => {
    expect(isValidPrice(MIN_PRICE_CENTS)).toBe(true)
    expect(isValidPrice(MIN_PRICE_CENTS - 1)).toBe(false)
    expect(isValidPrice(MAX_PRICE_CENTS)).toBe(true)
    expect(isValidPrice(MAX_PRICE_CENTS + 1)).toBe(false)
    expect(isValidPrice(1999.5)).toBe(false)
  })

  it("rounds to whole dollars half up", () => {
    expect(roundToDollar(2549)).toBe(2500)
    expect(roundToDollar(2550)).toBe(2600)
  })

  it("sums cents safely", () => {
    expect(sumCents([4000, 320, 7])).toBe(4327)
    expect(() => sumCents([1, 0.5])).toThrow(MoneyError)
  })
})
