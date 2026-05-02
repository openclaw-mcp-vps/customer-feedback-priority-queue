export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          AI-Powered · Customer Success
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Guessing Which Feedback{" "}
          <span className="text-[#58a6ff]">Actually Matters</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          FeedbackPQ uses AI to analyze customer feedback from every channel, then scores each item by impact, urgency, and customer tier — so your team always works on what moves the needle.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $39 / mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for trial · Cancel anytime</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Sentiment Analysis", "Customer Tier Weighting", "Urgency Detection", "Multi-source Ingestion", "Priority Queue Dashboard", "Support Tool Integrations"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$39</p>
          <p className="text-[#8b949e] text-sm mb-6">per month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited feedback ingestion",
              "AI priority scoring on every item",
              "Customer tier & value weighting",
              "Multi-channel: email, chat, forms",
              "Priority queue dashboard",
              "Slack & Zendesk integrations",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does the AI priority scoring work?</h3>
            <p className="text-sm text-[#8b949e]">Our AI analyzes each piece of feedback for sentiment, urgency signals, and business impact keywords. It then combines that with your customer's tier and lifetime value to produce a 0–100 priority score, so critical issues from high-value customers always surface first.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which feedback sources can I connect?</h3>
            <p className="text-sm text-[#8b949e]">FeedbackPQ ingests feedback from email inboxes, live chat transcripts, in-app forms, Zendesk tickets, and Intercom conversations. New integrations are added regularly based on customer requests.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I customize the scoring criteria?</h3>
            <p className="text-sm text-[#8b949e]">Yes. You can adjust the weight given to customer tier, revenue, urgency, and impact to match your team's priorities. Custom scoring rules let you pin or boost specific feedback categories that matter most to your business.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} FeedbackPQ. All rights reserved.
      </footer>
    </main>
  )
}
