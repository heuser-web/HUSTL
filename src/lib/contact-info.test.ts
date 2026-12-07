import { describe, expect, it } from "vitest"
import { contactNudge, detectContactInfo } from "./contact-info"

describe("detectContactInfo", () => {
  it.each([
    ["Text me at 775-555-0142", "phone"],
    ["call (775) 555 0142 when you're here", "phone"],
    ["my cell is +1 775.555.0142", "phone"],
    ["7755550142", "phone"],
    ["email me: jordan@gmail.com", "email"],
    ["just venmo me", "payment_app"],
    ["send it on cash app", "payment_app"],
    ["my cashtag is $jordanr", "payment_app"],
    ["add my snap @jordan.r", "social_handle"],
    ["ig: jordanrivers", "social_handle"],
  ])("flags %s", (text, kind) => {
    expect(detectContactInfo(text)).toContain(kind)
  })

  it.each([
    "See you at 3:00 PM by the bike racks",
    "It's $40 like the post says",
    "Room 312, third floor",
    "CHEM 121 midterm is on 10/14",
    "Order #12345 is under my name",
    "I can do 2-3 boxes at a time",
  ])("does not flag %s", (text) => {
    expect(detectContactInfo(text)).toEqual([])
  })
})

describe("contactNudge", () => {
  it("is silent when nothing is detected", () => {
    expect(contactNudge([])).toBeNull()
  })

  it("warns about off-app payment first", () => {
    expect(contactNudge(["phone", "payment_app"])).toMatch(/held payment/)
  })

  it("nudges for contact details", () => {
    expect(contactNudge(["phone"])).toMatch(/Keep it on HUSTL/)
  })
})
