import { describe, expect, it } from "vitest"
import { moderate, parseTaskSentence, suggestPrice } from "./parse-task"

const BRIEF_EXAMPLE =
  "need someone to help me move a couch from Argenta Hall to an apartment off Virginia St tomorrow around 3, I'll pay 40"

describe("parseTaskSentence", () => {
  it("fills the form from the brief's example sentence", () => {
    const t = parseTaskSentence(BRIEF_EXAMPLE)
    expect(t.category).toBe("moving")
    expect(t.priceCents).toBe(4000)
    expect(t.urgency).toBe("scheduled")
    expect(t.when).toBe("Tomorrow, around 3:00 PM")
    expect(t.place).toBe("Argenta Hall")
    expect(t.dropoff).toBe("an apartment off Virginia St")
    expect(t.title).toBe("Help me move a couch from Argenta Hall to an apartment off Virginia St")
  })

  it("handles rides, ASAP and dollar signs", () => {
    const t = parseTaskSentence("ride to the airport asap from Canada Hall, $25")
    expect(t.category).toBe("rides")
    expect(t.urgency).toBe("asap")
    expect(t.priceCents).toBe(2500)
    expect(t.place).toBe("Canada Hall")
  })

  it("falls back gracefully when there is nothing to parse", () => {
    const t = parseTaskSentence("help")
    expect(t.category).toBe("other")
    expect(t.priceCents).toBeNull()
    expect(t.place).toBeNull()
  })
})

describe("suggestPrice", () => {
  it("gives a range from similar tasks", () => {
    const s = suggestPrice("moving")
    expect(s).not.toBeNull()
    expect(s!.lowCents).toBeLessThanOrEqual(s!.highCents)
    expect(s!.label).toMatch(/^Suggested: \$\d+/)
  })
})

describe("moderate", () => {
  it.each(["Will write your essay for $50", "can someone take my quiz tomorrow", "selling a vape", "beer run tonight"])(
    "blocks %s",
    (text) => {
      expect(moderate(text)).not.toBeNull()
    },
  )

  it.each(["CHEM 121 tutoring before the exam", "help me move a couch", "ride to the airport"])("allows %s", (text) => {
    expect(moderate(text)).toBeNull()
  })
})
