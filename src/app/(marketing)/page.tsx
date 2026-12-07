import { Earners } from "@/components/marketing/earners"
import { Faq } from "@/components/marketing/faq"
import { Hero } from "@/components/marketing/hero"
import { HowItWorks } from "@/components/marketing/how-it-works"
import { Pillars } from "@/components/marketing/pillars"
import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import { Ticker } from "@/components/marketing/ticker"
import { Trust } from "@/components/marketing/trust"
import { WaitlistSection } from "@/components/marketing/waitlist-section"

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Ticker />
        <HowItWorks />
        <Pillars />
        <Trust />
        <Earners />
        <Faq />
        <WaitlistSection />
      </main>
      <SiteFooter />
    </>
  )
}
