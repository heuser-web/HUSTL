import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { TaskCard, type TaskCardData } from "@/components/brand/task-card"
import { Button } from "@/components/ui/button"

// Illustrative examples only (not real people).
const EXAMPLES: TaskCardData[] = [
  {
    id: "ex-1",
    title: "help me move a couch from Argenta to an apt off Virginia St",
    category: "moving",
    priceCents: 4000,
    urgency: "today",
    place: "Argenta Hall",
    postedAgo: "4m ago",
    poster: { name: "Jordan R.", rating: 4.9, ratingCount: 23 },
  },
  {
    id: "ex-2",
    title: "5 AM ride to RNO on friday, I have one bag",
    category: "rides",
    priceCents: 2500,
    urgency: "scheduled",
    place: "Canada Hall",
    postedAgo: "just now",
    poster: { name: "Priya S.", rating: 5, ratingCount: 8 },
  },
  {
    id: "ex-3",
    title: "grab my food from the Student Union, I'm stuck in lab",
    category: "food_runs",
    priceCents: 1000,
    urgency: "asap",
    place: "Student Union",
    postedAgo: "12m ago",
    poster: { name: "Marcus T.", rating: 4.8, ratingCount: 41 },
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_0%,rgb(123_92_255/0.35),transparent_70%),radial-gradient(50%_40%_at_100%_70%,rgb(200_255_46/0.14),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-20 lg:pb-28">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold ring-1 ring-line-strong">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            live at UNR · .edu only
          </span>
          <h1 className="font-display text-[clamp(3.6rem,15vw,6.25rem)] text-text">
            your campus.
            <br />
            <span className="text-lime">on demand.</span>
          </h1>
          <p className="max-w-md text-lg text-pretty text-muted-foreground">
            post a task, book a student, sell your stuff. everyone&apos;s verified, everyone&apos;s from your campus,
            and your money&apos;s held until the job is done.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/sign-in">
                get in with your .edu <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href="#how">how it works</a>
            </Button>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck aria-hidden className="size-4 text-lime" />
            free to join. you only pay when you book.
          </p>
        </div>

        {/* A loose stack of example cards: two on phones, three from sm up. */}
        <div aria-hidden className="relative mx-auto h-[410px] w-full max-w-[400px] sm:h-[600px]">
          <div className="absolute top-0 left-0 z-10 w-[90%] -rotate-3 animate-rise [animation-delay:120ms]">
            <div className="animate-float [animation-delay:-2s]">
              <TaskCard task={EXAMPLES[0]!} className="shadow-2xl shadow-black/60" />
            </div>
          </div>
          <div className="absolute top-[190px] right-0 z-20 hidden w-[88%] rotate-2 animate-rise [animation-delay:260ms] sm:block">
            <div className="animate-float [animation-delay:-4s]">
              <TaskCard task={EXAMPLES[1]!} className="shadow-2xl shadow-black/60 ring-purple/60" />
            </div>
          </div>
          <div className="absolute top-[196px] left-[3%] z-30 w-[88%] -rotate-1 animate-rise [animation-delay:400ms] sm:top-[385px]">
            <div className="animate-float">
              <TaskCard task={EXAMPLES[2]!} className="shadow-2xl shadow-black/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
