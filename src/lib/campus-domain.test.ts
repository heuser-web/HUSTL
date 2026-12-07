import { describe, expect, it } from "vitest"
import { emailBelongsTo, emailDomain } from "./campus-domain"

const UNR = ["unr.edu"]

describe("campus domain gate (mirrors the SQL tests)", () => {
  it.each(["jordan@unr.edu", "jordan@student.unr.edu", "  JORDAN@UNR.EDU ", "a@cs.student.unr.edu"])(
    "accepts %s",
    (e) => {
      expect(emailBelongsTo(e, UNR)).toBe(true)
    },
  )

  it.each([
    "jordan@gmail.com",
    "jordan@evilunr.edu",
    "jordan@unr.edu.evil.com",
    "jordan@unr.education",
    "unr.edu",
    "a@b@unr.edu",
    "@unr.edu",
    "",
  ])("rejects %s", (e) => {
    expect(emailBelongsTo(e, UNR)).toBe(false)
  })

  it("extracts a lowercase domain", () => {
    expect(emailDomain(" A@Student.UNR.edu ")).toBe("student.unr.edu")
    expect(emailDomain("nope")).toBeNull()
  })
})
