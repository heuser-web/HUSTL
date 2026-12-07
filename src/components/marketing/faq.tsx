import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQ = [
  {
    q: "who can join?",
    a: "anyone with a .edu email from a school HUSTL is live at. right now that's the University of Nevada, Reno, and subdomains like student.unr.edu count. more campuses soon.",
  },
  {
    q: "what does it cost?",
    a: "joining is free. when you book or buy in-app there's an 8% service fee on top of the price. people earning keep 100% of their price.",
  },
  {
    q: "how do payments work?",
    a: "you pay when someone accepts your task or booking. we hold the money until you confirm the job is done, then release it. if you don't respond within 48 hours of them marking it done, it releases automatically.",
  },
  {
    q: "what can't I post?",
    a: "no doing someone's assignments or exams (tutoring is fine), no alcohol, drugs or weapons, and nothing illegal. every post is checked before it goes live.",
  },
  {
    q: "is meeting up safe?",
    a: "meet at public campus spots like the Student Union or the Knowledge Center, share your trip with a friend, and keep your chats on HUSTL. you never need to give out your number.",
  },
  {
    q: "can I pay cash for marketplace stuff?",
    a: "yes. sellers can allow cash at meetup. paying in-app is the protected option: your money is held until you confirm pickup.",
  },
  {
    q: "my school isn't on here.",
    a: "join the waitlist below. we open campuses where students ask the loudest.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-[clamp(3rem,10vw,6rem)]">
          questions<span className="text-lime">?</span>
        </h2>
        <Accordion type="single" collapsible className="mt-10 flex flex-col gap-2">
          {FAQ.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`q-${i}`}
              className="rounded-3xl border-0 bg-surface px-5 ring-1 ring-line data-[state=open]:ring-line-strong"
            >
              <AccordionTrigger className="min-h-14 text-left text-base font-bold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[0.95rem] text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
