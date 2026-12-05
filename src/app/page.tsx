import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { ProblemSolution } from "@/components/ProblemSolution"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Languages } from "@/components/Languages"
import { Pricing } from "@/components/Pricing"
import { FAQ } from "@/components/FAQ"
import { Footer } from "@/components/Footer"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <Languages />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}