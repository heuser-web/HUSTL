import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#safety", label: "Safety" },
  { href: "#earn", label: "Earn" },
  { href: "#faq", label: "FAQ" },
]

export function SiteHeader() {
  return (
    <header className="pt-safe sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ink">
          <Logo size="sm" />
          <span className="sr-only">HUSTL home</span>
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className="hidden h-11 items-center rounded-full px-4 text-sm font-medium text-ink hover:bg-sunk sm:inline-flex"
          >
            Sign in
          </Link>
          <Button asChild size="sm">
            <Link href="/sign-in">Join with .edu</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
