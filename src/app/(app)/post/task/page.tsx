import type { Metadata } from "next"
import { BackLink } from "@/components/demo/detail"
import { PostTaskForm } from "./post-task-form"

export const metadata: Metadata = { title: "Post a task" }

export default function PostTaskPage() {
  return (
    <div className="flex flex-col gap-6 pt-4 lg:pt-8">
      <BackLink href="/home" label="Cancel" />
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">
          Post a <em className="text-ember">task</em>
        </h1>
        <p className="mt-2 text-ink-2">Couch won&apos;t fit in the Uber? Post it.</p>
      </header>
      <PostTaskForm />
    </div>
  )
}
