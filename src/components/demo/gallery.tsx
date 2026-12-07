"use client"

import { useState } from "react"
import { cn } from "cn"
import { Photo } from "@/components/brand/photo"
import type { PhotoKey } from "@/demo/photos"

/** Main photo plus thumbnails. Up to 6 photos. */
export function Gallery({
  photos,
  label,
  aspect = "aspect-[4/3]",
}: {
  photos: PhotoKey[]
  label: string
  aspect?: string
}) {
  const [index, setIndex] = useState(0)
  const current = photos[index] ?? photos[0]!
  return (
    <div className="flex flex-col gap-3">
      <div className={cn("relative overflow-hidden rounded-card bg-sunk ring-1 ring-rule", aspect)}>
        <Photo
          key={current}
          photo={current}
          alt={`${label}, photo ${index + 1} of ${photos.length}`}
          fill
          eager={index === 0}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="animate-in duration-300 fade-in"
        />
      </div>
      {photos.length > 1 ? (
        <div role="group" aria-label="Photos" className="flex gap-2">
          {photos.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              aria-label={`Show photo ${i + 1}`}
              className={cn(
                "relative size-16 overflow-hidden rounded-xl bg-sunk ring-offset-2 ring-offset-paper transition sm:size-20",
                i === index ? "ring-2 ring-ink" : "opacity-75 ring-1 ring-rule hover:opacity-100",
              )}
            >
              <Photo photo={p} alt="" fill sizes="80px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
