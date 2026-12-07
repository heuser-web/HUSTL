import Link from "next/link"
import { cacheLife } from "next/cache"
import { Logo } from "@/components/brand/logo"

/** The year is cached (and refreshed daily) so the landing page stays fully static. */
async function CopyrightYear() {
  "use cache"
  cacheLife("days")
  return <>{new Date().getFullYear()}</>
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink bg-paper pt-16 pb-[calc(env(safe-area-inset-bottom)+2.5rem)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Logo size="lg" />
          <p className="mt-3 font-serif text-xl text-ink-2 italic">Your campus, on demand.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-ink-2">
          <a href="#how" className="hover:text-ink">
            How it works
          </a>
          <a href="#safety" className="hover:text-ink">
            Safety
          </a>
          <a href="#faq" className="hover:text-ink">
            FAQ
          </a>
          <Link href="/sign-in" className="hover:text-ink">
            Sign in
          </Link>
          <Link href="/credits" className="hover:text-ink">
            Photo credits
          </Link>
        </nav>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        <p className="border-t border-rule pt-6 text-xs text-muted-foreground">
          © <CopyrightYear /> HUSTL. Made for students who get things done. Not affiliated with any university.
        </p>
      </div>
    </footer>
  )
}
