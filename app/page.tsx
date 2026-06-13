export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs uppercase tracking-widest">
          Developer Tool
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Debug Webhook Failures<br />
          <span className="text-[#58a6ff]">with Visual Timeline</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Capture every webhook request, inspect full request/response payloads, test retry logic, and pinpoint failures — all in a live visual dashboard.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Debugging — $15/mo
        </a>
        <div className="mt-12 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left text-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-2 text-[#8b949e] text-xs">webhook-debugger — live feed</span>
          </div>
          <div className="space-y-2">
            <div className="flex gap-3">
              <span className="text-[#3fb950]">✓</span>
              <span><span className="text-[#58a6ff]">POST</span> /hooks/stripe/payment_intent.succeeded <span className="text-[#8b949e]">200 · 142ms</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#f85149]">✗</span>
              <span><span className="text-[#58a6ff]">POST</span> /hooks/github/push <span className="text-[#f85149]">500 · timeout</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#e3b341]">↺</span>
              <span><span className="text-[#58a6ff]">POST</span> /hooks/shopify/order.created <span className="text-[#e3b341]">retry 2/3</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#3fb950]">✓</span>
              <span><span className="text-[#58a6ff]">POST</span> /hooks/sendgrid/email.delivered <span className="text-[#8b949e]">200 · 89ms</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <div className="text-[#58a6ff] text-xs uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited webhook endpoints',
              'Full request & response inspection',
              'Visual failure timeline',
              'Retry logic simulator',
              'Real-time live feed',
              'Failure analytics & alerts',
              'PostgreSQL-backed history'
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-bold text-white mb-2">How does webhook capture work?</h3>
            <p className="text-[#8b949e] text-sm">You get a unique endpoint URL per integration. Point your provider (Stripe, GitHub, Shopify, etc.) at that URL and every request is captured with full headers, body, and response data stored in real time.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-bold text-white mb-2">Can I replay failed webhooks?</h3>
            <p className="text-[#8b949e] text-sm">Yes. The retry simulator lets you resend any captured request against your live or staging endpoint, so you can test fixes without waiting for the provider to retry.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-bold text-white mb-2">Is my webhook data secure?</h3>
            <p className="text-[#8b949e] text-sm">All data is encrypted at rest and in transit. Endpoints are isolated per account and you can purge history at any time. We never log secrets or authorization headers in plaintext.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-[#8b949e] text-xs">
        © {new Date().getFullYear()} Webhook Debugger Pro · Built for developers
      </footer>
    </main>
  )
}
