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
    <header className="pt-safe sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-lime">
          <Logo size="sm" />
          <span className="sr-only">HUSTL home</span>
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-text"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    </header>
  )
}
