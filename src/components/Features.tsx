"use client"

import {
  Bot,
  Shield,
  Globe,
  Clock,
  Bell,
  BarChart2,
  Settings,
  Zap,
  CheckCircle2,
} from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "AI Reply Generation",
    description:
      "Claude AI reads each review and writes a personalized, professional reply that matches your brand voice.",
  },
  {
    icon: Globe,
    title: "Hindi, Hinglish & English",
    description:
      "Automatically detects the review language and replies in the same language — naturally and correctly.",
  },
  {
    icon: Shield,
    title: "Smart Risk Detection",
    description:
      "4-5 star reviews post automatically. 1-3 star reviews wait for your approval. You define the threshold.",
  },
  {
    icon: Zap,
    title: "Auto-Post Safe Reviews",
    description:
      "Positive reviews get instant replies 24/7. No manual work needed for happy customers.",
  },
  {
    icon: Bell,
    title: "Instant Notifications",
    description:
      "Get notified via email or WhatsApp when a negative review needs your attention.",
  },
  {
    icon: Settings,
    title: "Customizable AI Tone",
    description:
      "Set reply tone (formal/friendly), business policies, and auto-post rules per location.",
  },
  {
    icon: BarChart2,
    title: "Analytics Dashboard",
    description:
      "Track review volume, sentiment trends, response rates, and language distribution over time.",
  },
  {
    icon: CheckCircle2,
    title: "Edit & Regenerate",
    description:
      "Don't like the AI reply? Edit it manually or ask AI to regenerate with one click.",
  },
  {
    icon: Clock,
    title: "24/7 Review Monitoring",
    description:
      "Vercel Cron checks for new reviews every 5 minutes — you never miss a single review.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Manage Reviews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Built for Indian businesses. Every feature designed to save time and protect your reputation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-lg bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                <feature.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}