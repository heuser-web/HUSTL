import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Flag } from "lucide-react"
import { UserAvatar } from "@/components/brand/user-avatar"
import { CONVERSATIONS, conversation as findConversation, user } from "@/demo/data"
import type { PhotoKey } from "@/demo/photos"
import { Chat } from "./chat"

export function generateStaticParams() {
  return CONVERSATIONS.map((c) => ({ id: c.id }))
}

export const metadata: Metadata = { title: "Chat" }

const SUBJECT_HREF = { task: "/tasks/", service: "/services/", listing: "/market/" } as const
const ATTACH: Record<string, PhotoKey> = {
  "jordan-couch": "task-boxes-room",
  "priya-chem": "service-notes",
  "noah-fridge": "listing-mini-fridge",
  "marcus-cut": "service-barber-chair",
}

export default async function ChatPage({ params }: PageProps<"/inbox/[id]">) {
  const { id } = await params
  const c = findConversation(id)
  if (!c) notFound()
  const other = user(c.withId)

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-8rem)] w-full max-w-2xl flex-col">
      <header className="sticky top-0 z-10 -mx-4 flex items-center gap-3 border-b border-rule bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <Link
          href="/inbox"
          className="grid size-11 place-items-center rounded-full hover:bg-sunk"
          aria-label="Back to inbox"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <UserAvatar name={other.name} size={40} />
        <div className="min-w-0 flex-1">
          <h1 className="font-semibold text-ink">
            <span className="sr-only">Chat with </span>
            {other.name}
          </h1>
          <Link
            href={`${SUBJECT_HREF[c.subject.kind]}${c.subject.id}`}
            className="block truncate text-xs text-muted-foreground underline-offset-2 hover:underline"
          >
            {c.subject.title}
          </Link>
        </div>
        <Link
          href="/admin"
          className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-sunk hover:text-ink"
          aria-label={`Report or block ${other.name}`}
        >
          <Flag className="size-4" />
        </Link>
      </header>
      <Chat
        initial={c.messages}
        otherFirst={other.name.split(" ")[0]!}
        attachPhoto={ATTACH[c.id] ?? "task-boxes-room"}
      />
    </div>
  )
}
