"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ImagePlus, SendHorizontal, ShieldAlert } from "lucide-react"
import { cn } from "cn"
import { Photo } from "@/components/brand/photo"
import { Button } from "@/components/ui/button"
import { contactNudge, detectContactInfo } from "@/lib/contact-info"
import type { DemoMessage } from "@/demo/data"
import type { PhotoKey } from "@/demo/photos"

type Msg = DemoMessage & { photo?: PhotoKey; id: number }

const REPLIES = ["Sounds good!", "Perfect, see you then.", "Got it, thanks!", "On it."]

export function Chat({
  initial,
  otherFirst,
  attachPhoto,
}: {
  initial: DemoMessage[]
  otherFirst: string
  attachPhoto: PhotoKey
}) {
  const [messages, setMessages] = useState<Msg[]>(() => initial.map((m, i) => ({ ...m, id: i })))
  const [draft, setDraft] = useState("")
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const replyCount = useRef(0)
  const draftNudge = contactNudge(detectContactInfo(draft))

  // Open at the newest message. Runs after the router settles, and survives
  // StrictMode's double effect run because the cleanup just reschedules it.
  useEffect(() => {
    const id = requestAnimationFrame(() => window.scrollTo({ top: document.documentElement.scrollHeight }))
    return () => cancelAnimationFrame(id)
  }, [])

  // After that, glide to each new message.
  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, typing])

  function send(body: string, photo?: PhotoKey) {
    setMessages((m) => [...m, { id: m.length, from: "me", body, at: "Now", photo }])
    setDraft("")
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      const reply = REPLIES[replyCount.current++ % REPLIES.length]!
      setMessages((m) => [...m, { id: m.length, from: "them", body: reply, at: "Now" }])
    }, 1600)
  }

  const lastMine = [...messages].reverse().find((m) => m.from === "me")

  return (
    <div className="flex flex-1 flex-col">
      <ol className="flex flex-1 flex-col gap-2 py-6" aria-live="polite">
        {messages.map((m) => {
          const nudge = m.from === "them" ? contactNudge(detectContactInfo(m.body)) : null
          return (
            <li key={m.id} className={cn("flex flex-col", m.from === "me" ? "items-end" : "items-start")}>
              <motion.div
                initial={m.at === "Now" ? { opacity: 0, y: 8, scale: 0.98 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
                className={cn(
                  "max-w-[82%] overflow-hidden rounded-[20px] text-[0.95rem] leading-relaxed",
                  m.from === "me"
                    ? "rounded-br-md bg-ink text-paper"
                    : "rounded-bl-md bg-card text-ink ring-1 ring-rule",
                  !m.photo && "px-4 py-2.5",
                )}
              >
                {m.photo ? (
                  <div className="relative aspect-[4/3] w-60">
                    <Photo photo={m.photo} alt="Photo you sent" fill sizes="240px" />
                  </div>
                ) : (
                  m.body
                )}
              </motion.div>
              <span className="mt-1 px-1 text-[11px] text-muted-foreground">
                {m.at}
                {m === lastMine ? (typing || m.at !== "Now" ? " · Read" : " · Delivered") : ""}
              </span>
              {nudge ? (
                <p className="mt-1.5 flex max-w-[82%] gap-2 rounded-xl bg-warn-soft px-3 py-2 text-xs text-warn">
                  <ShieldAlert aria-hidden className="size-4 shrink-0" />
                  {nudge}
                </p>
              ) : null}
            </li>
          )
        })}
        <AnimatePresence>
          {typing ? (
            <motion.li
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <span className="flex gap-1 rounded-[20px] rounded-bl-md bg-card px-4 py-3.5 ring-1 ring-rule">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: `${i * 140}ms` }}
                  />
                ))}
              </span>
              <span className="text-xs text-muted-foreground">{otherFirst} is typing</span>
            </motion.li>
          ) : null}
        </AnimatePresence>
        <div ref={endRef} />
      </ol>

      <form
        className="sticky bottom-[calc(env(safe-area-inset-bottom)+4.25rem)] -mx-4 flex flex-col gap-2 border-t border-rule bg-paper px-4 pt-3 pb-3 sm:-mx-6 sm:px-6 lg:bottom-0 lg:border-t-0 lg:pb-6"
        onSubmit={(e) => {
          e.preventDefault()
          if (draft.trim()) send(draft.trim())
        }}
      >
        {draftNudge ? (
          <p role="status" className="flex gap-2 rounded-xl bg-warn-soft px-3 py-2 text-xs text-warn">
            <ShieldAlert aria-hidden className="size-4 shrink-0" />
            {draftNudge}
          </p>
        ) : null}
        <div className="flex items-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Attach a photo"
            onClick={() => send("", attachPhoto)}
          >
            <ImagePlus />
          </Button>
          <label htmlFor="chat-input" className="sr-only">
            Message {otherFirst}
          </label>
          <textarea
            id="chat-input"
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                if (draft.trim()) send(draft.trim())
              }
            }}
            placeholder={`Message ${otherFirst}`}
            className="field-sizing-content max-h-32 min-h-11 flex-1 resize-none rounded-[22px] border border-rule-strong bg-card px-4 py-2.5 text-base text-ink outline-none placeholder:text-muted-foreground focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/12"
          />
          <Button type="submit" size="icon" aria-label="Send" disabled={!draft.trim()}>
            <SendHorizontal />
          </Button>
        </div>
      </form>
    </div>
  )
}
