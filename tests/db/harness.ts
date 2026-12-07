import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { PGlite, type Transaction } from "@electric-sql/pglite"

const ROOT = join(import.meta.dirname, "..", "..")
const MIGRATIONS = join(ROOT, "supabase", "migrations")

export type Role = "anon" | "authenticated" | "service_role"

/** A fresh in-memory Postgres with the shim, every migration and the seed applied. */
export async function freshDatabase({ seed = true }: { seed?: boolean } = {}) {
  const db = new PGlite()
  await db.exec(readFileSync(join(ROOT, "tests", "db", "supabase-shim.sql"), "utf8"))
  for (const file of readdirSync(MIGRATIONS)
    .filter((f) => f.endsWith(".sql"))
    .sort()) {
    try {
      await db.exec(readFileSync(join(MIGRATIONS, file), "utf8"))
    } catch (err) {
      throw new Error(`migration ${file} failed: ${(err as Error).message}`)
    }
  }
  if (seed) await db.exec(readFileSync(join(ROOT, "supabase", "seed.sql"), "utf8"))
  return db
}

/**
 * Run `fn` as an API caller would: as the given Postgres role with the given
 * JWT claims, inside a transaction that is always rolled back.
 */
export async function as<T>(
  db: PGlite,
  role: Role,
  claims: Record<string, unknown>,
  fn: (tx: Transaction) => Promise<T>,
): Promise<T> {
  let result: T | undefined
  await db
    .transaction(async (tx) => {
      await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ role, ...claims })])
      await tx.exec(`set local role ${role}`)
      result = await fn(tx)
      await tx.rollback()
    })
    .catch((err: unknown) => {
      // PGlite surfaces our deliberate rollback as an error; anything else is real.
      if (!(err instanceof Error) || !/rollback/i.test(err.message)) throw err
    })
  return result as T
}
