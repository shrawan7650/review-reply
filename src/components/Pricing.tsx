"use client"

import { Check, X, HelpCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/month",
    description: "Perfect for small businesses getting started",
    features: [
      { name: "1 Google Business location", included: true },
      { name: "50 AI replies/month", included: true },
      { name: "Hindi, Hinglish & English support", included: true },
      { name: "Auto-post 4-5 star reviews", included: true },
      { name: "Approval dashboard for 1-3 stars", included: true },
      { name: "Email notifications", included: true },
      { name: "Analytics dashboard", included: false },
      { name: "WhatsApp notifications", included: false },
      { name: "Priority support", included: false },
      { name: "API access", included: false },
    ],
    cta: "Start Free",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "/month",
    description: "For growing businesses with multiple locations",
    features: [
      { name: "Up to 5 locations", included: true },
      { name: "500 AI replies/month", included: true },
      { name: "Hindi, Hinglish & English support", included: true },
      { name: "Auto-post 4-5 star reviews", included: true },
      { name: "Approval dashboard for 1-3 stars", included: true },
      { name: "Email + WhatsApp notifications", included: true },
      { name: "Full analytics dashboard", included: true },
      { name: "Custom reply templates", included: true },
      { name: "Priority email support", included: true },
      { name: "API access", included: false },
    ],
    cta: "Get Started",
    variant: "default" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For chains and agencies with high volume",
    features: [
      { name: "Unlimited locations", included: true },
      { name: "Unlimited AI replies", included: true },
      { name: "Hindi, Hinglish & English support", included: true },
      { name: "Auto-post 4-5 star reviews", included: true },
      { name: "Approval dashboard for 1-3 stars", included: true },
      { name: "Email + WhatsApp + Slack notifications", included: true },
      { name: "Advanced analytics & reports", included: true },
      { name: "Custom reply templates", included: true },
      { name: "Dedicated account manager", included: true },
      { name: "Full API access", included: true },
    ],
    cta: "Contact Sales",
    variant: "outline" as const,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Start free. Upgrade when you need more. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border p-6 bg-white ${
                plan.popular
                  ? "border-primary-300 shadow-lg ring-2 ring-primary-200"
                  : "border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="h-5 w-5 text-gray-300 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? "text-gray-700" : "text-gray-400 line-through"}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              {plan.name === "Enterprise" ? (
                <Button className="w-full" variant={plan.variant} size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView()}>
                  {plan.cta}
                </Button>
              ) : (
                <Link href="/signup">
                  <Button className="w-full" variant={plan.variant} size="lg">
                    {plan.cta}
                  </Button>
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* FAQ hint */}
        <div className="mt-16 text-center">
          <p className="text-gray-600">
            Have questions? <a href="#faq" className="text-primary-600 hover:underline font-medium">Check our FAQ</a> or contact us.
          </p>
        </div>
      </div>
    </section>
  )
}