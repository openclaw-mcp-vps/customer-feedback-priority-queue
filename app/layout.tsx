import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "FeedbackPQ — AI-Powered Customer Feedback Priority Queue",
  description: "Automatically score and prioritize customer feedback by impact, urgency, and customer value. Built for customer success teams and product managers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6b5cdf59-0d21-4e58-94f9-1ba6e6f03e0c"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
