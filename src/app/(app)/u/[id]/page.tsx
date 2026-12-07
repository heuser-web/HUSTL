import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BackLink } from "@/components/demo/detail"
import { ProfileView } from "@/components/demo/profile-view"
import { USERS } from "@/demo/data"

export function generateStaticParams() {
  return Object.keys(USERS)
    .filter((id) => id !== "me")
    .map((id) => ({ id }))
}

export async function generateMetadata({ params }: PageProps<"/u/[id]">): Promise<Metadata> {
  const { id } = await params
  return { title: USERS[id]?.name ?? "Profile" }
}

export default async function UserPage({ params }: PageProps<"/u/[id]">) {
  const { id } = await params
  if (!USERS[id] || id === "me") notFound()
  return (
    <div>
      <div className="pt-4">
        <BackLink href="/home" label="Back" />
      </div>
      <ProfileView userId={id} />
    </div>
  )
}
