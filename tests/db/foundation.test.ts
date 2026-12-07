import { afterAll, beforeAll, describe, expect, it } from "vitest"
import type { PGlite } from "@electric-sql/pglite"
import { as, freshDatabase } from "./harness"

let db: PGlite

beforeAll(async () => {
  db = await freshDatabase()
})

afterAll(async () => {
  await db.close()
})

async function campusFor(email: string) {
  const { rows } = await db.query<{ slug: string }>("select slug from public.campus_for_email($1)", [email])
  return rows[0]?.slug ?? null
}

describe("migrations", () => {
  it("apply cleanly with the seed", async () => {
    const { rows } = await db.query<{ n: number }>("select count(*)::int as n from public.campus_landmarks")
    expect(rows[0]!.n).toBeGreaterThanOrEqual(7)
  })

  it("seed includes every landmark named in the brief", async () => {
    const { rows } = await db.query<{ name: string }>("select name from public.campus_landmarks")
    const names = rows.map((r) => r.name).join(" | ")
    for (const needle of [
      "Student Union",
      "Knowledge Center",
      "Argenta Hall",
      "Canada Hall",
      "Lawlor",
      "Wiegand",
      "Quad",
    ]) {
      expect(names).toContain(needle)
    }
  })
})

describe("domain gate: campus_for_email", () => {
  it.each([
    ["jordan@unr.edu", "unr"],
    ["jordan@student.unr.edu", "unr"],
    ["  JORDAN@UNR.EDU ", "unr"],
    ["a@cs.student.unr.edu", "unr"],
  ])("accepts %s", async (email, slug) => {
    expect(await campusFor(email)).toBe(slug)
  })

  it.each([
    "jordan@gmail.com",
    "jordan@evilunr.edu",
    "jordan@unr.edu.evil.com",
    "jordan@unr.education",
    "jordan@.unr.edu.com",
    "unr.edu",
    "a@b@unr.edu",
    "@unr.edu",
    "",
  ])("rejects %s", async (email) => {
    expect(await campusFor(email)).toBeNull()
  })

  it("ignores inactive campuses", async () => {
    await db.exec(
      "insert into public.campuses (slug, name, short_name, email_domains, is_active) values ('closed', 'Closed U', 'CU', array['closed.edu'], false)",
    )
    expect(await campusFor("x@closed.edu")).toBeNull()
  })

  it("prefers the most specific domain", async () => {
    await db.exec(
      "insert into public.campuses (slug, name, short_name, email_domains) values ('med', 'Med School', 'MED', array['med.bigstate.edu']), ('big', 'Big State', 'BSU', array['bigstate.edu'])",
    )
    expect(await campusFor("x@med.bigstate.edu")).toBe("med")
    expect(await campusFor("x@bigstate.edu")).toBe("big")
  })
})

describe("campuses table", () => {
  it("requires lowercase domains", async () => {
    await expect(
      db.exec(
        "insert into public.campuses (slug, name, short_name, email_domains) values ('upper', 'Upper U', 'UU', array['Upper.EDU'])",
      ),
    ).rejects.toThrow()
  })

  it("never lets two campuses claim the same domain", async () => {
    await expect(
      db.exec(
        "insert into public.campuses (slug, name, short_name, email_domains) values ('copy', 'Copy U', 'CU', array['unr.edu'])",
      ),
    ).rejects.toThrow(/already belongs/)
  })

  it("stores a per-campus fee", async () => {
    const { rows } = await db.query<{ fee_bps: number }>("select fee_bps from public.campuses where slug = 'unr'")
    expect(rows[0]!.fee_bps).toBe(800)
  })
})

describe("API access (RLS)", () => {
  it("anyone can read active campuses", async () => {
    const slugs = await as(db, "anon", {}, async (tx) => {
      const { rows } = await tx.query<{ slug: string }>("select slug from public.campuses")
      return rows.map((r) => r.slug)
    })
    expect(slugs).toContain("unr")
    expect(slugs).not.toContain("closed")
  })

  it("nobody can write campuses through the API", async () => {
    await expect(
      as(db, "authenticated", { sub: crypto.randomUUID() }, (tx) =>
        tx.query("update public.campuses set fee_bps = 0 where slug = 'unr'"),
      ),
    ).resolves.toBeDefined()
    const { rows } = await db.query<{ fee_bps: number }>("select fee_bps from public.campuses where slug = 'unr'")
    expect(rows[0]!.fee_bps).toBe(800)
  })

  it("landmarks are not readable until the auth migration adds campus policies", async () => {
    const n = await as(db, "anon", {}, async (tx) => {
      const { rows } = await tx.query<{ n: number }>("select count(*)::int as n from public.campus_landmarks")
      return rows[0]!.n
    })
    expect(n).toBe(0)
  })
})

describe("waitlist", () => {
  it("cannot be read or written directly through the API", async () => {
    await expect(as(db, "anon", {}, (tx) => tx.query("select * from public.waitlist"))).rejects.toThrow(
      /permission denied/,
    )
    await expect(
      as(db, "anon", {}, (tx) =>
        tx.query("insert into public.waitlist (email, school_name) values ('a@b.edu', 'Some School')"),
      ),
    ).rejects.toThrow(/permission denied/)
  })

  it("join_waitlist adds a row and is silent about duplicates", async () => {
    for (let i = 0; i < 2; i++) {
      await db.transaction(async (tx) => {
        await tx.exec("set local role anon")
        await tx.query("select public.join_waitlist($1, $2, 'landing')", [
          "  New.Student@BoiseState.edu ",
          "Boise State",
        ])
      })
    }
    const { rows } = await db.query<{ email: string; n: number }>(
      "select email, count(*) over ()::int as n from public.waitlist",
    )
    expect(rows).toEqual([{ email: "new.student@boisestate.edu", n: 1 }])
  })

  it("join_waitlist validates its input", async () => {
    await expect(db.query("select public.join_waitlist('not-an-email', 'Boise State')")).rejects.toThrow(
      /invalid email/,
    )
    await expect(db.query("select public.join_waitlist('a@b.edu', 'x')")).rejects.toThrow(/invalid school/)
    await expect(db.query("select public.join_waitlist('a@b.edu', 'Boise State', 'spam')")).rejects.toThrow(
      /invalid source/,
    )
  })
})
