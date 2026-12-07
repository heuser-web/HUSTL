import type { Metadata } from "next"
import { BackLink } from "@/components/demo/detail"
import { PostListingForm } from "./post-listing-form"

export const metadata: Metadata = { title: "Sell something" }

export default function PostListingPage() {
  return (
    <div className="flex flex-col gap-6 pt-4 lg:pt-8">
      <BackLink href="/home" label="Cancel" />
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">
          Sell <em className="text-ember">something</em>
        </h1>
        <p className="mt-2 text-ink-2">That mini-fridge isn&apos;t moving itself.</p>
      </header>
      <PostListingForm />
    </div>
  )
}
