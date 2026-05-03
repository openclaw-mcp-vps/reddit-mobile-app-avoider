export default function Home() {
  const faqs = [
    {
      q: "Which browsers are supported?",
      a: "Chrome, Firefox, and Edge are fully supported. The extension works on any Chromium-based browser."
    },
    {
      q: "What does the premium plan include?",
      a: "Premium unlocks custom CSS injection, advanced blocking rules, and a web dashboard to manage all your settings."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel anytime from your dashboard. No questions asked, no hidden fees."
    }
  ];

  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-16">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          Browser Extension
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Browse Reddit Mobile<br />
          <span className="text-[#58a6ff]">Without the App Nagging</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Instantly hide Reddit&apos;s app banners, bypass login walls, and remove
          those annoying &ldquo;Open in App&rdquo; popups — so you can just read.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Get Premium &mdash; $3/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Free tier available &bull; Cancel anytime</p>
      </section>

      {/* Pricing */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Premium</div>
          <div className="text-5xl font-bold text-white mb-1">$3</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Hide all app promotion banners",
              "Bypass Reddit login walls",
              "Remove \"Open in App\" popups",
              "Custom CSS injection",
              "Advanced blocking rules",
              "Web dashboard for settings"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-1">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-16">
        &copy; {new Date().getFullYear()} Reddit Mobile App Avoider. Not affiliated with Reddit.
      </footer>
    </main>
  );
}
