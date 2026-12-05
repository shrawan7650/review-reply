"use client"

import { XCircle, CheckCircle2, Clock, MessageSquare, AlertTriangle, Brain, Shield } from "lucide-react"

const problems = [
  {
    icon: Clock,
    title: "Reviews pile up",
    description: "New reviews come in daily but you're too busy to respond to each one personally.",
  },
  {
    icon: MessageSquare,
    title: "Language barrier",
    description: "Customers write in Hindi, Hinglish, or English — replying in the right language takes time.",
  },
  {
    icon: AlertTriangle,
    title: "Negative reviews hurt",
    description: "1-3 star reviews need careful, empathetic responses — one wrong word can escalate things.",
  },
  {
    icon: XCircle,
    title: "Inconsistent replies",
    description: "Different team members reply differently. No standard tone, no brand voice.",
  },
]

const solutions = [
  {
    icon: Brain,
    title: "AI understands every language",
    description: "Claude AI detects Hindi, Hinglish, or English automatically and replies in the same language naturally.",
  },
  {
    icon: CheckCircle2,
    title: "Smart risk detection",
    description: "4-5 star reviews auto-post. 1-3 star reviews go to your approval queue — you stay in control.",
  },
  {
    icon: MessageSquare,
    title: "Context-aware replies",
    description: "AI mentions specific details from the review (food quality, staff behavior, wait time) — not generic templates.",
  },
  {
    icon: Shield,
    title: "Safe & compliant",
    description: "No refund promises, no medical claims, no personal data. Every reply passes a safety check before posting.",
  },
]

export function ProblemSolution() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            The Problem with Manual Review Management
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Most Indian businesses ignore reviews because it's time-consuming. But unanswered reviews lose customers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Problems */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <XCircle className="h-6 w-6 text-red-500" />
              What goes wrong
            </h3>
            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div key={index} className="flex gap-4 p-4 bg-white rounded-lg border border-gray-100">
                  <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center">
                    <problem.icon className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{problem.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{problem.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-primary-600" />
              How ReviewReply AI fixes it
            </h3>
            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div key={index} className="flex gap-4 p-4 bg-white rounded-lg border border-gray-100">
                  <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <solution.icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{solution.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{solution.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}