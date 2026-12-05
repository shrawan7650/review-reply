"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "How does ReviewReply AI detect the review language?",
    answer:
      "Our AI analyzes the review text and automatically detects whether it's Hindi (Devanagari script), Hinglish (Hindi written in English letters), or English. It then generates the reply in the exact same language.",
  },
  {
    question: "Can I edit the AI-generated reply before it posts?",
    answer:
      "Yes! For 1-3 star reviews, the reply goes to your approval dashboard where you can edit, regenerate, approve, or reject. For 4-5 star reviews, you can enable auto-post or require approval — it's configurable.",
  },
  {
    question: "Is my Google Business data secure?",
    answer:
      "Absolutely. We use Google OAuth 2.0 with secure token storage. Access tokens are encrypted in our database. We only request the 'business.manage' scope needed for reviews. You can disconnect anytime.",
  },
  {
    question: "What happens if the AI generates an inappropriate reply?",
    answer:
      "Every reply passes through a safety filter that blocks refund promises, medical claims, personal data, and inappropriate content. Flagged replies are blocked and regenerated automatically. You always have final approval for risky reviews.",
  },
  {
    question: "How often does the system check for new reviews?",
    answer:
      "Our system checks for new reviews every 5 minutes using Vercel Cron jobs. You can also manually trigger a fetch from your dashboard anytime.",
  },
  {
    question: "Can I use this for multiple business locations?",
    answer:
      "Yes! The Free plan supports 1 location. The Pro plan supports up to 5 locations. Enterprise supports unlimited locations. Each location has its own settings and approval queue.",
  },
  {
    question: "What if I exceed my monthly reply limit?",
    answer:
      "You'll receive a notification when you're at 80% and 100% of your limit. You can upgrade your plan or wait for the next billing cycle. No reviews are lost — they'll queue for processing.",
  },
  {
    question: "Does ReviewReply AI work with all business types?",
    answer:
      "Yes. Restaurants, clinics, salons, retail stores, hotels, gyms, coaching centers — any business with a Google Business Profile. You can set business-specific policies and tone during onboarding.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about ReviewReply AI
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden"
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-medium text-gray-900 pr-10">{faq.question}</h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
              </summary>
              <div className="px-6 pb-6 animate-in fade-in-0 zoom-in-95 duration-200">
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center p-8 bg-primary-50 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-6">
            We're here to help. Contact our team and we'll get back to you within 24 hours.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-primary-600 font-medium hover:underline"
          >
            Contact Support
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}