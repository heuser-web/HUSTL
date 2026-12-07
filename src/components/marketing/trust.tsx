import { BadgeCheck, Ban, Lock, MapPin, MessageCircle, Star } from "lucide-react"

const POINTS = [
  {
    icon: BadgeCheck,
    title: ".edu verified",
    body: "everyone on HUSTL is a real student at your school. no burner accounts.",
  },
  { icon: MapPin, title: "campus-only", body: "you only see your own campus. no randos from across town." },
  { icon: Lock, title: "money held", body: "payment locks in when a job is accepted and releases when it's done." },
  {
    icon: Star,
    title: "reviews both ways",
    body: "after every job, both sides rate each other. reputation is earned.",
  },
  { icon: Ban, title: "report & block", body: "on every profile, post and message. a real human reviews reports." },
  { icon: MessageCircle, title: "keep it on HUSTL", body: "no need to share your number. meet at busy campus spots." },
]

export function Trust() {
  return (
    <section id="safety" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-navy p-7 ring-1 ring-white/10 sm:p-12">
        <p className="text-sm font-bold text-lime">trust &amp; safety</p>
        <h2 className="mt-2 font-display text-[clamp(3rem,9vw,5.5rem)]">safe by default.</h2>
        <p className="mt-4 max-w-xl text-lg text-[#c9cfe0]">
          instagram stories and group chats don&apos;t check who you&apos;re meeting. we do.
        </p>
        <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime text-bg">
                <p.icon aria-hidden className="size-5" />
              </span>
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-[#c9cfe0]">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 rounded-2xl bg-white/5 p-4 text-sm text-[#c9cfe0] ring-1 ring-white/10">
          not allowed: doing someone&apos;s homework or exams (tutoring is fine), alcohol, drugs, weapons, or anything
          illegal. every post gets checked before it goes live.
        </p>
      </div>
    </section>
  )
}
