"use client"

import { Globe, CheckCircle2, MessageSquare, Sparkles } from "lucide-react"

const languages = [
  {
    name: "Hindi (Devanagari)",
    native: "हिंदी",
    code: "hi",
    description: "Full Devanagari script support. Replies use proper Hindi grammar and formal tone.",
    exampleReview: "बहुत अच्छा अनुभव रहा। डॉक्टर ने बहुत अच्छे से इलाज किया।",
    exampleReply: "आपकी प्रतिक्रिया के लिए धन्यवाद! हमें खुशी है कि आपको हमारा इलाज पसंद आया। फिर पधारें!",
  },
  {
    name: "Hinglish",
    native: "Hinglish",
    code: "hinglish",
    description: "Hindi written in English script. Most common for Indian mobile users. Natural conversational tone.",
    exampleReview: "Bahut badhiya service thi, doctor ne acche se check kiya. Staff bhi polite tha.",
    exampleReply: "Bahut dhanyawad aapke review ke liye! Khushi hui ki aapko hamari service pasand aayi. Phir milenge!",
  },
  {
    name: "English",
    native: "English",
    code: "en",
    description: "Professional Indian English. Warm but formal. Understands local context and expressions.",
    exampleReview: "Great experience! The doctor explained everything clearly and the staff was very helpful.",
    exampleReply: "Thank you for your kind words! We're glad the doctor could help and our staff made you feel welcome. See you again!",
  },
]

export function Languages() {
  return (
    <section id="languages" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
              India-First Language Support
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Speaks Your Customers' Language
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI detects the review language automatically and replies in the exact same language — Hindi, Hinglish, or English. No translation errors, no awkward phrasing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="relative p-6 bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-lg bg-primary-50 flex items-center justify-center">
                  <Globe className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{lang.name}</h3>
                  <span className="text-sm text-gray-500">{lang.native}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-6">{lang.description}</p>

              {/* Example */}
              <div className="space-y-4 text-sm">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-medium text-gray-900 mb-1">Customer Review:</p>
                  <p className="text-gray-700 italic">"{lang.exampleReview}"</p>
                </div>
                <div className="bg-primary-50 rounded-lg p-4 border border-primary-100">
                  <p className="font-medium text-primary-900 mb-1">AI Reply:</p>
                  <p className="text-primary-800">"{lang.exampleReply}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key capabilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: CheckCircle2,
              title: "Auto Language Detection",
              desc: "No manual selection needed. AI detects language from review text.",
            },
            {
              icon: MessageSquare,
              title: "Native Script Support",
              desc: "Devanagari for Hindi, Latin for Hinglish & English.",
            },
            {
              icon: Sparkles,
              title: "Cultural Context",
              desc: "Understands Indian expressions, honorifics, and local nuances.",
            },
            {
              icon: Globe,
              title: "Mixed Language Handling",
              desc: "Handles code-switching (Hindi + English in same review) naturally.",
            },
          ].map((cap, i) => (
            <div key={i} className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center mb-3">
                <cap.icon className="h-5 w-5 text-primary-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">{cap.title}</h4>
              <p className="text-gray-600 text-sm">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}