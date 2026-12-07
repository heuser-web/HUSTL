import { DemoBar } from "@/components/demo/demo-bar"
import { AppShell } from "@/components/shell/app-shell"
import { CAMPUS, CONVERSATIONS } from "@/demo/data"

const unread = CONVERSATIONS.reduce((n, c) => n + c.unread, 0)

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <AppShell campusName={CAMPUS.name} banner={<DemoBar />} unread={unread} wide>
      {children}
    </AppShell>
  )
}
