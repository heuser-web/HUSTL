import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQ = [
  {
    q: "Who can join?",
    a: "Anyone with a .edu email from a school HUSTL is live at. Right now that's the University of Nevada, Reno, and subdomains like student.unr.edu count. More campuses soon.",
  },
  {
    q: "What does it cost?",
    a: "Joining is free. When you book or buy in the app there's an 8% service fee on top of the price. People earning keep 100% of their price.",
  },
  {
    q: "How do payments work?",
    a: "You pay when someone accepts your task or booking. We hold the money until you confirm the job is done, then release it. If you don't respond within 48 hours of them marking it done, it releases automatically.",
  },
  {
    q: "What can't I post?",
    a: "No doing someone's assignments or exams (tutoring is fine), no alcohol, drugs or weapons, and nothing illegal. Every post is checked before it goes live.",
  },
  {
    q: "Is meeting up safe?",
    a: "Meet at busy campus spots like the Student Union or the Knowledge Center, share your plans with a friend, and keep your chats on HUSTL. You never need to give out your number.",
  },
  {
    q: "Can I pay cash for marketplace stuff?",
    a: "Yes, if the seller allows it. Paying in the app is the protected option: your money is held until you confirm pickup.",
  },
  {
    q: "My school isn't on here.",
    a: "Join the waitlist below. We open campuses where students ask the loudest.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div>
          <p className="label-caps text-muted-foreground">FAQ</p>
          <h2 className="font-display mt-4 text-[clamp(2.6rem,7vw,4.25rem)] text-ink">Questions, answered.</h2>
        </div>
        <Accordion type="single" collapsible className="border-t border-rule">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`q-${i}`} className="border-b border-rule">
              <AccordionTrigger className="min-h-16 items-center py-5 text-left text-lg font-medium text-ink hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-xl pb-6 text-base leading-relaxed text-ink-2">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
