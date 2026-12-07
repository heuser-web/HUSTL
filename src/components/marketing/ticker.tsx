const ITEMS = [
  "couch move · $40",
  "5 AM airport ride · $25",
  "CHEM 121 tutor tonight · $30/hr",
  "fresh cut before formal · $20",
  "mini-fridge · $45",
  "grad pics · $60+",
  "move-out deep clean · $50",
  "used calc textbook · $35",
  "fix my wifi · $15",
  "game-day tickets · $30",
]

/** Scrolling strip of example gigs. Pauses for reduced-motion users via the global CSS rule. */
export function Ticker() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div aria-hidden className="relative -rotate-1 overflow-hidden border-y border-line bg-lime py-3.5">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="font-display text-2xl text-bg">
            {item} <span className="ml-8">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
