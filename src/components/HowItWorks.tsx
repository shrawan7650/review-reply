"use client"

import { ArrowRight, Check, Circle, ExternalLink, RefreshCw, MessageSquare, Shield } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Connect Google Business",
    description:
      "Sign up and securely connect your Google Business Profile using OAuth. Select your location(s).",
    icon: ExternalLink,
  },
  {
    number: "02",
    title: "Set Your Preferences",
    description:
      "Choose reply tone, auto-post rating threshold, business policies, and notification preferences.",
    icon: Shield,
  },
  {
    number: "03",
    title: "AI Fetches & Analyzes Reviews",
    description:
      "Every 5 minutes, new reviews are fetched. AI reads each review, detects language, and analyzes sentiment.",
    icon: RefreshCw,
  },
  {
    number: "04",
    title: "AI Generates Replies",
    description:
      "Claude writes a contextual reply in Hindi, Hinglish, or English — mentioning specific details from the review.",
    icon: MessageSquare,
  },
  {
    number: "05",
    title: "Smart Routing",
    description:
      "4-5 star reviews auto-post. 1-3 star reviews go to your approval dashboard. You decide the threshold.",
    icon: Check,
  },
  {
    number: "06",
    title: "You Approve or Edit",
    description:
      "Review pending replies in your dashboard. Approve, edit, regenerate, or reject — then post to Google.",
    icon: Shield,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It Works in 6 Simple Steps
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Set up once, then let AI handle your reviews automatically — with you in control.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line connecting steps */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-start gap-8 ${index % 2 === 0 ? "lg:pr-20" : "lg:pl-20 lg:self-end"}`}
              >
                {/* Step number and circle */}
                <div
                  className={`flex-shrink-0 flex flex-col items-center ${
                    index % 2 === 0 ? "lg:absolute lg:right-0 lg:translate-x-1/2" : "lg:absolute lg:left-0 lg:-translate-x-1/2"
                  }`}
                >
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold text-lg">
                    {step.number}
                  </div>
                  <div className="hidden lg:block absolute top-12 bottom-0 left-1/2 w-0.5 bg-gray-200" />
                </div>

                {/* Step content */}
                <div
                  className={`flex-1 p-6 bg-white rounded-xl border border-gray-100 ${
                    index % 2 === 0 ? "lg:w-1/2" : "lg:w-1/2 lg:ml-auto"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center">
                      <step.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile version - simple list */}
        <div className="lg:hidden mt-8 space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
                {step.number}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <step.icon className="h-5 w-5 text-primary-600" />
                  <h3 className="font-semibold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}