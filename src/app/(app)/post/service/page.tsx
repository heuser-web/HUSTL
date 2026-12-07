import type { Metadata } from "next"
import { BackLink } from "@/components/demo/detail"
import { PostServiceForm } from "./post-service-form"

export const metadata: Metadata = { title: "Offer a service" }

export default function PostServicePage() {
  return (
    <div className="flex flex-col gap-6 pt-4 lg:pt-8">
      <BackLink href="/home" label="Cancel" />
      <header>
        <h1 className="font-display text-4xl text-ink sm:text-5xl">
          Offer a <em className="text-ember">service</em>
        </h1>
        <p className="mt-2 text-ink-2">Cuts, tutoring, photos. Name your price.</p>
      </header>
      <PostServiceForm />
    </div>
  )
}
