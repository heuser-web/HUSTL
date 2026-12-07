/**
 * Generates every brand raster from the real Anton/Inter glyph outlines:
 * PWA icons, maskable icon, apple-touch icon, favicon, OG image and an SVG
 * wordmark. Run with `pnpm icons`. Output is committed to /public.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import opentype from "opentype.js"
import sharp from "sharp"

const ROOT = join(import.meta.dirname, "..")
const OUT = join(ROOT, "public", "icons")
const BRAND = join(ROOT, "public", "brand")
mkdirSync(OUT, { recursive: true })
mkdirSync(BRAND, { recursive: true })

const BG = "#0B0B0F"
const LIME = "#C8FF2E"
const TEXT = "#F5F5F0"
const MUTED = "#9A9AA6"
const PURPLE = "#7B5CFF"

function loadFont(path: string) {
  const buf = readFileSync(join(ROOT, "node_modules", path))
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
}

const anton = loadFont("@fontsource/anton/files/anton-latin-400-normal.woff")
const interBold = loadFont("@fontsource/inter/files/inter-latin-700-normal.woff")

/**
 * Lay out glyphs by hand (advance width + kerning). opentype.js's shaping engine
 * chokes on some GSUB tables in Inter, and we never need ligatures here.
 */
function glyphPath(font: opentype.Font, text: string, x: number, y: number, size: number): opentype.Path {
  const scale = size / font.unitsPerEm
  const path = new opentype.Path()
  let cursor = x
  let prev: opentype.Glyph | null = null
  for (const ch of text) {
    const glyph = font.charToGlyph(ch)
    if (prev) cursor += font.getKerningValue(prev, glyph) * scale
    // Passing the font lets composite glyphs (i, j, accented letters) resolve.
    path.extend(glyph.getPath(cursor, y, size, undefined, font))
    cursor += (glyph.advanceWidth ?? 0) * scale
    prev = glyph
  }
  return path
}

/** Serialize a path ourselves: opentype.js's toPathData emits NaN for some integer coordinates. */
function toD(path: opentype.Path): string {
  const n = (v: number) => {
    if (!Number.isFinite(v)) throw new Error(`non-finite coordinate ${v}`)
    return Number(v.toFixed(2)).toString()
  }
  return path.commands
    .map((c) => {
      switch (c.type) {
        case "M":
          return `M${n(c.x)} ${n(c.y)}`
        case "L":
          return `L${n(c.x)} ${n(c.y)}`
        case "C":
          return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
        case "Q":
          return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
        default:
          return "Z"
      }
    })
    .join("")
}

/** SVG path data for `text`, scaled so its ink box is `width` wide, centred at (cx, cy). */
function textPath(
  font: opentype.Font,
  text: string,
  opts: { cx: number; cy: number; width?: number; height?: number },
) {
  const probe = glyphPath(font, text, 0, 0, 100)
  const box = probe.getBoundingBox()
  const inkW = box.x2 - box.x1
  const inkH = box.y2 - box.y1
  const scale = opts.width ? opts.width / inkW : (opts.height ?? 100) / inkH
  const size = 100 * scale
  const w = inkW * scale
  const h = inkH * scale
  const x = opts.cx - w / 2 - box.x1 * scale
  const y = opts.cy + h / 2 - box.y2 * scale
  return { d: toD(glyphPath(font, text, x, y, size)), w, h }
}

function squareSvg(size: number, { radius, inner, mark }: { radius: number; inner: number; mark: "word" | "h" }) {
  const c = size / 2
  const glyph =
    mark === "word"
      ? textPath(anton, "HUSTL", { cx: c, cy: c, width: size * inner })
      : textPath(anton, "H", { cx: c, cy: c, height: size * inner })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${BG}"/>
  <path d="${glyph.d}" fill="${LIME}"/>
</svg>`
}

async function png(svg: string, file: string) {
  if (process.env.ICON_DEBUG) writeFileSync(join(process.env.ICON_DEBUG, `${file}.svg`), svg)
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(join(OUT, file))
  console.log("wrote", file)
}

async function main() {
  // App icons: full wordmark. "any" icons get rounded corners; maskable and
  // apple-touch are full-bleed squares because the OS applies its own mask.
  await png(squareSvg(192, { radius: 40, inner: 0.72, mark: "word" }), "icon-192.png")
  await png(squareSvg(512, { radius: 108, inner: 0.72, mark: "word" }), "icon-512.png")
  await png(squareSvg(512, { radius: 0, inner: 0.56, mark: "word" }), "maskable-512.png")
  await png(squareSvg(180, { radius: 0, inner: 0.7, mark: "word" }), "apple-touch-icon.png")
  // Favicons: a single H reads better at 16–32px.
  await png(squareSvg(32, { radius: 7, inner: 0.66, mark: "h" }), "favicon-32.png")
  writeFileSync(join(OUT, "icon.svg"), squareSvg(64, { radius: 14, inner: 0.66, mark: "h" }))
  console.log("wrote icon.svg")
  // Small monochrome badge for Android notification trays.
  const badge = textPath(anton, "H", { cx: 48, cy: 48, height: 64 })
  await png(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><path d="${badge.d}" fill="#FFFFFF"/></svg>`,
    "badge-96.png",
  )

  // Standalone wordmark for marketing use.
  const word = textPath(anton, "HUSTL", { cx: 300, cy: 150, width: 560 })
  writeFileSync(
    join(BRAND, "hustl-wordmark.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${Math.floor(150 - word.h / 2 - 20)} 600 ${Math.ceil(word.h + 40)}" role="img" aria-label="HUSTL"><path d="${word.d}" fill="${LIME}"/></svg>`,
  )
  console.log("wrote brand/hustl-wordmark.svg")

  // Open Graph image 1200x630.
  const ogWord = textPath(anton, "HUSTL", { cx: 600, cy: 250, width: 820 })
  const tag = textPath(interBold, "Your campus. On demand.", { cx: 600, cy: 455, height: 46 })
  const sub = textPath(interBold, "verified .edu students only", { cx: 600, cy: 530, height: 24 })
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="0.12" cy="0.1" r="0.6"><stop offset="0" stop-color="${PURPLE}" stop-opacity="0.45"/><stop offset="1" stop-color="${PURPLE}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0.92" cy="0.95" r="0.55"><stop offset="0" stop-color="${LIME}" stop-opacity="0.22"/><stop offset="1" stop-color="${LIME}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${BG}"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <path d="${ogWord.d}" fill="${LIME}"/>
  <path d="${tag.d}" fill="${TEXT}"/>
  <path d="${sub.d}" fill="${MUTED}"/>
</svg>`
  await sharp(Buffer.from(og))
    .png({ compressionLevel: 9 })
    .toFile(join(ROOT, "src", "app", "opengraph-image.png"))
  console.log("wrote app/opengraph-image.png")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
