import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "ReviewReply AI - Automate Google Review Replies with AI",
  description:
    "Automate Google Business Profile review replies with AI that speaks Hindi, Hinglish & English. Auto-post 4-5 star reviews, approve 1-3 star reviews. Built for Indian businesses.",
  keywords: [
    "Google reviews",
    "review management",
    "AI replies",
    "Google Business Profile",
    "Hindi reviews",
    "Hinglish",
    "reputation management",
    "Indian businesses",
  ],
  authors: [{ name: "ReviewReply AI" }],
  creator: "ReviewReply AI",
  publisher: "ReviewReply AI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://reviewreply.ai",
    title: "ReviewReply AI - Automate Google Review Replies with AI",
    description:
      "Automate Google Business Profile review replies with AI that speaks Hindi, Hinglish & English.",
    siteName: "ReviewReply AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReviewReply AI - Automate Google Review Replies",
    description:
      "AI-powered review management for Indian businesses. Hindi, Hinglish & English support.",
  },
  verification: {
    google: "google-site-verification-code",
  },
}

export const viewport: Viewport = {
  themeColor: "#16a34a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  )
}