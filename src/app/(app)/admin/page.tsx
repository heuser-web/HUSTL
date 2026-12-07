import type { Metadata } from "next"
import { cn } from "cn"
import { ADMIN_CAMPUSES, ADMIN_METRICS, ADMIN_QUEUE, ADMIN_REPORTS } from "@/demo/data"
import { ModerationQueue } from "./moderation-queue"

export const metadata: Metadata = { title: "Admin", robots: { index: false } }

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-10 pt-6 lg:pt-10">
      <header>
        <p className="label-caps text-ember">Admin · demo</p>
        <h1 className="font-display mt-2 text-4xl text-ink sm:text-5xl">Trust & safety console</h1>
        <p className="mt-2 text-ink-2">
          Moderation, reports and campuses. In the real app this is behind an admin role check.
        </p>
      </header>

      <section>
        <h2 className="label-caps mb-4 text-muted-foreground">This week · UNR</h2>
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {ADMIN_METRICS.map((m) => (
            <div key={m.label} className="rounded-card bg-card p-5 ring-1 ring-rule">
              <dt className="text-sm text-muted-foreground">{m.label}</dt>
              <dd className="mt-2 text-2xl font-semibold text-ink tabular-nums">{m.value}</dd>
              <dd className="mt-1 text-xs font-semibold text-pine">{m.delta} vs last week</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="label-caps mb-4 text-muted-foreground">Moderation queue ({ADMIN_QUEUE.length})</h2>
        <ModerationQueue items={ADMIN_QUEUE} />
      </section>

      <section>
        <h2 className="label-caps mb-4 text-muted-foreground">Reports</h2>
        <div className="overflow-x-auto rounded-card bg-card ring-1 ring-rule">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-rule text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  What
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Reason
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Reported by
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {ADMIN_REPORTS.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-4 font-medium text-ink">{r.target}</td>
                  <td className="px-5 py-4 text-ink-2">{r.reason}</td>
                  <td className="px-5 py-4 text-ink-2">
                    {r.reporter} · {r.at}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        r.status === "open" ? "bg-ember-soft text-ember" : "bg-pine-soft text-pine",
                      )}
                    >
                      {r.status === "open" ? "Open" : "Actioned"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="label-caps mb-4 text-muted-foreground">Campuses</h2>
        <ul className="grid gap-3 lg:grid-cols-3">
          {ADMIN_CAMPUSES.map((c) => (
            <li key={c.name} className="flex flex-col gap-2 rounded-card bg-card p-5 ring-1 ring-rule">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-ink">{c.name}</p>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                    c.status === "Live"
                      ? "bg-pine-soft text-pine"
                      : c.status === "Pilot"
                        ? "bg-warn-soft text-warn"
                        : "bg-sunk text-ink-2",
                  )}
                >
                  {c.status}
                </span>
              </div>
              <p className="text-sm text-ink-2">{c.domains}</p>
              <p className="text-sm text-muted-foreground">
                Fee {c.fee} · {c.users}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
