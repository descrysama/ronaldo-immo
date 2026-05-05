import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Problem } from "@/components/sections/Problem"
import { Solution } from "@/components/sections/Solution"
import { Stats } from "@/components/sections/Stats"
import { Demo } from "@/components/sections/Demo"
import { Pricing } from "@/components/sections/Pricing"
import { Testimonials } from "@/components/sections/Testimonials"
import { Roadmap } from "@/components/sections/Roadmap"
import { CTA } from "@/components/sections/CTA"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Stats />
        <Demo />
        <Pricing />
        <Testimonials />
        <Roadmap />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
