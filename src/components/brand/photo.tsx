import Image from "next/image"
import { cn } from "cn"
import { PHOTOS, type PhotoKey } from "@/demo/photos"

/**
 * An openly licensed photo from the demo set, with a blur-up placeholder.
 * Use `fill` inside a positioned, sized parent; otherwise it sizes itself.
 */
export function Photo({
  photo,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  fill = false,
  eager = false,
  className,
}: {
  photo: PhotoKey
  alt: string
  sizes?: string
  fill?: boolean
  /** Above-the-fold: load immediately with high priority. */
  eager?: boolean
  className?: string
}) {
  const p = PHOTOS[photo]
  const common = {
    src: p.src,
    alt,
    sizes,
    placeholder: "blur" as const,
    blurDataURL: p.blurDataURL,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
  }
  if (fill) return <Image {...common} alt={alt} fill className={cn("object-cover", className)} />
  return <Image {...common} alt={alt} width={p.width} height={p.height} className={className} />
}
