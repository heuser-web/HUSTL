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
    <footer className="border-t border-line px-4 pt-14 pb-[calc(env(safe-area-inset-bottom)+2.5rem)] sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo size="lg" />
          <p className="mt-2 text-muted-foreground">your campus. on demand.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted-foreground">
          <a href="#how" className="hover:text-text">
            How it works
          </a>
          <a href="#safety" className="hover:text-text">
            Safety
          </a>
          <a href="#faq" className="hover:text-text">
            FAQ
          </a>
          <Link href="/sign-in" className="hover:text-text">
            Sign in
          </Link>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-muted-foreground">
        © <CopyrightYear /> HUSTL. made for students who get stuff done. not affiliated with any university.
      </p>
    </footer>
  )
}
