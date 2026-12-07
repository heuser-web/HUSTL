import type { Metadata } from "next"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { EmptyState } from "@/components/brand/states"
import { UserAvatar } from "@/components/brand/user-avatar"
import { CONVERSATIONS, user } from "@/demo/data"

export const metadata: Metadata = { title: "Inbox" }

const KIND_LABEL = { task: "Task", service: "Booking", listing: "Listing" } as const

export default function InboxPage() {
  return (
    <div className="flex flex-col gap-6 pt-6 lg:pt-10">
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">Inbox</h1>
        <p className="mt-2 text-ink-2">Every chat is tied to a task, booking or listing. No numbers needed.</p>
      </header>
      {CONVERSATIONS.length === 0 ? (
        <EmptyState
          icon={<MessageCircle />}
          title="No messages yet"
          body="When you accept, book or ask about something, the chat shows up here."
        />
      ) : (
        <ul className="divide-y divide-rule overflow-hidden rounded-card bg-card ring-1 ring-rule">
          {CONVERSATIONS.map((c) => {
            const other = user(c.withId)
            const last = c.messages[c.messages.length - 1]!
            return (
              <li key={c.id}>
                <Link
                  href={`/inbox/${c.id}`}
                  className="flex items-center gap-4 px-4 py-4 transition-colors hover:bg-sunk/50 sm:px-5"
                >
                  <UserAvatar name={other.name} size={48} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className={c.unread ? "font-semibold text-ink" : "font-medium text-ink"}>{other.name}</p>
                      <span className="shrink-0 text-xs text-muted-foreground">{c.lastAt}</span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {KIND_LABEL[c.subject.kind]} · {c.subject.title}
                    </p>
                    <p className={`mt-0.5 truncate text-sm ${c.unread ? "font-medium text-ink" : "text-ink-2"}`}>
                      {last.from === "me" ? "You: " : ""}
                      {last.body}
                    </p>
                  </div>
                  {c.unread ? (
                    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ember px-1.5 text-xs font-bold text-paper">
                      {c.unread}
                      <span className="sr-only"> unread</span>
                    </span>
                  ) : null}
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
