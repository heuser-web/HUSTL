import type { Metadata } from "next"
import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { Photo } from "@/components/brand/photo"
import { SignInFlow } from "./sign-in-flow"

export const metadata: Metadata = { title: "Sign in" }

export default function SignInPage() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-ink lg:block">
        <Photo photo="campus-knowledge-center" alt="" fill eager sizes="50vw" className="opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 text-paper">
          <p className="font-display text-5xl">Your campus, on demand.</p>
          <p className="mt-3 max-w-md text-paper/85">
            Only students with a verified .edu email get in. Everyone you meet here goes to your school.
          </p>
          <p className="mt-6 text-xs text-paper/70">Mathewson-IGT Knowledge Center, University of Nevada, Reno</p>
        </div>
      </aside>
      <main id="main" className="pt-safe flex flex-col px-5 pb-10 sm:px-10">
        <header className="flex h-16 items-center justify-between">
          <Link href="/" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ink">
            <Logo size="sm" />
            <span className="sr-only">HUSTL home</span>
          </Link>
          <Link
            href="/home"
            className="text-sm font-medium text-ink-2 underline-offset-4 hover:text-ink hover:underline"
          >
            Skip to the demo
          </Link>
        </header>
        <div className="flex flex-1 items-center justify-center py-10">
          <SignInFlow />
        </div>
      </main>
    </div>
  )
}
