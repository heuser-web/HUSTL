import type { Metadata } from "next"
import Link from "next/link"
import { Photo } from "@/components/brand/photo"
import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import { PHOTOS } from "@/demo/photos"

export const metadata: Metadata = { title: "Photo credits" }

export default function CreditsPage() {
  const photos = Object.values(PHOTOS)
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="label-caps text-muted-foreground">Credits</p>
        <h1 className="font-display mt-3 text-5xl text-ink">Photos</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">
          The photos in the HUSTL demo are openly licensed work by the photographers below, found through{" "}
          <a href="https://openverse.org" className="underline underline-offset-2">
            Openverse
          </a>
          . They were resized and cropped for the web. People and listings in the demo are fictional and are not
          connected to these photographers or to anyone shown.
        </p>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <li key={p.key}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sunk ring-1 ring-rule">
                <Photo photo={p.key} alt={p.title} fill sizes="(min-width: 1024px) 270px, 50vw" />
              </div>
              <p className="mt-3 line-clamp-2 text-sm font-medium text-ink">{p.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                by {p.creator} · {p.license} ·{" "}
                <Link href={p.source} className="underline underline-offset-2 hover:text-ink">
                  source
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  )
}
