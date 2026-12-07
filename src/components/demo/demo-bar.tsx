import Link from "next/link"

/** A slim, honest notice that everything in the app area is sample data. */
export function DemoBar() {
  return (
    <div className="border-b border-rule bg-ink text-paper">
      <p className="mx-auto flex max-w-5xl items-center justify-center gap-2 px-4 py-2 text-center text-xs">
        <span className="label-caps rounded-full bg-paper/15 px-2 py-0.5 text-[0.62rem]">Demo</span>
        You&apos;re browsing sample data. Nothing here is real or saved.
        <Link href="/" className="underline decoration-paper/40 underline-offset-2 hover:decoration-paper">
          Back to site
        </Link>
      </p>
    </div>
  )
}
