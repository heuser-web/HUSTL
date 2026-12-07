import type { Metadata } from "next"
import { ProfileView } from "@/components/demo/profile-view"

export const metadata: Metadata = { title: "Profile" }

export default function MyProfilePage() {
  return <ProfileView userId="me" />
}
