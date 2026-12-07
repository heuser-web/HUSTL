"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, House, MessageCircle, Plus, Search, User, Wallet } from "lucide-react"
import { cn } from "cn"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { PostChooser } from "./post-chooser"

export const NAV_ITEMS = [
  { href: "/home", label: "Home", icon: House },
  { href: "/search", label: "Search", icon: Search },
  { href: "/inbox", label: "Inbox", icon: MessageCircle },
  { href: "/profile", label: "Profile", icon: User },
] as const

const DESKTOP_EXTRAS = [
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/earnings", label: "Earnings", icon: Wallet },
] as const

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/** Mobile bottom tab bar with the big lime + in the middle. */
export function BottomNav({ preview = false, unread = 0 }: { preview?: boolean; unread?: number }) {
  const pathname = usePathname() ?? ""
  const [left, right] = [NAV_ITEMS.slice(0, 2), NAV_ITEMS.slice(2)]
  const item = (it: (typeof NAV_ITEMS)[number]) => {
    const active = isActive(pathname, it.href)
    return (
      <Link
        key={it.href}
        href={it.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-lime",
          active ? "text-lime" : "text-muted-foreground hover:text-text",
        )}
      >
        <it.icon aria-hidden className="size-6" strokeWidth={active ? 2.6 : 2} />
        {it.label}
        {it.href === "/inbox" && unread > 0 ? (
          <span className="absolute top-1.5 right-[calc(50%-18px)] grid h-4 min-w-4 place-items-center rounded-full bg-lime px-1 text-[10px] font-bold text-bg">
            {unread > 9 ? "9+" : unread}
            <span className="sr-only"> unread</span>
          </span>
        ) : null}
      </Link>
    )
  }
  return (
    <nav
      aria-label="Main"
      className={cn(
        "z-40 border-t border-line bg-bg/90 backdrop-blur-xl",
        preview ? "relative" : "pb-safe fixed inset-x-0 bottom-0 lg:hidden",
      )}
    >
      <div className="mx-auto flex w-full max-w-lg items-center gap-1 px-2 py-1.5">
        {left.map(item)}
        <div className="flex flex-1 justify-center">
          <PostChooser
            trigger={
              <Button
                size="icon-lg"
                aria-label="Post something"
                className="-mt-7 shadow-[0_10px_40px_-8px_var(--lime)]"
              >
                <Plus className="size-7" strokeWidth={3} />
              </Button>
            }
          />
        </div>
        {right.map(item)}
      </div>
    </nav>
  )
}

/** Desktop sidebar. */
export function SideNav({ preview = false, campusName }: { preview?: boolean; campusName?: string }) {
  const pathname = usePathname() ?? ""
  return (
    <aside
      className={cn(
        "hidden w-64 shrink-0 flex-col gap-2 border-r border-line bg-bg px-4 py-6 lg:flex",
        preview ? "relative h-[520px]" : "sticky top-0 h-dvh",
      )}
    >
      <Link href="/home" className="mb-2 rounded-xl px-3 outline-none focus-visible:ring-2 focus-visible:ring-lime">
        <Logo size="md" />
        <span className="sr-only">HUSTL home</span>
      </Link>
      {campusName ? <p className="mb-4 px-3 text-xs font-semibold text-muted-foreground">{campusName}</p> : null}
      <nav aria-label="Main" className="flex flex-col gap-1">
        {[...NAV_ITEMS, ...DESKTOP_EXTRAS].map((it) => {
          const active = isActive(pathname, it.href)
          return (
            <Link
              key={it.href}
              href={it.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-3 rounded-full px-4 text-[0.95rem] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-lime",
                active ? "bg-surface text-lime" : "text-muted-foreground hover:bg-surface hover:text-text",
              )}
            >
              <it.icon aria-hidden className="size-5" />
              {it.label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-6">
        <PostChooser
          trigger={
            <Button size="lg" className="w-full">
              <Plus strokeWidth={3} /> Post
            </Button>
          }
        />
      </div>
    </aside>
  )
}
