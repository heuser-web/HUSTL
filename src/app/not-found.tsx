import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="flex max-w-md flex-col items-center gap-5">
        <Logo size="md" />
        <p className="label-caps text-ember">404</p>
        <h1 className="font-display text-5xl text-ink">That page wandered off.</h1>
        <p className="text-ink-2">
          The task, listing or profile you&apos;re looking for isn&apos;t here. It may have been taken down or never
          existed.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/home">Back to the feed</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">HUSTL home</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
