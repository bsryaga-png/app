interface PricingHeroProps {
  billing: 'monthly' | 'yearly';
  setBilling: (b: 'monthly' | 'yearly') => void;
}

export default function PricingHero({ billing, setBilling }: PricingHeroProps) {
  return (
    <section className="relative bg-navy pt-32" style={{ minHeight: '60vh', paddingBottom: '80px' }}>
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-16">
        <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal">
          PRICING
        </span>
        <h1
          className="font-display text-white"
          style={{
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          Simple pricing. Powerful platform.
        </h1>
        <p
          className="mx-auto mt-4 font-body text-white/70"
          style={{
            fontSize: 'clamp(18px, 1.6vw, 22px)',
            maxWidth: '560px',
          }}
        >
          Start free. Scale as your team grows. Every plan includes core workflow intelligence.
        </p>

        {/* Billing Toggle */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-pill p-1.5" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <button
            onClick={() => setBilling('monthly')}
            className="rounded-pill px-5 py-2 font-body text-sm font-medium transition-all duration-200"
            style={{
              background: billing === 'monthly' ? 'white' : 'transparent',
              color: billing === 'monthly' ? '#001F3F' : 'rgba(255,255,255,0.6)',
            }}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className="inline-flex items-center gap-2 rounded-pill px-5 py-2 font-body text-sm font-medium transition-all duration-200"
            style={{
              background: billing === 'yearly' ? 'white' : 'transparent',
              color: billing === 'yearly' ? '#001F3F' : 'rgba(255,255,255,0.6)',
            }}
          >
            Yearly
            <span
              className="rounded-pill px-2 py-0.5 font-mono text-[10px] font-medium"
              style={{
                background: billing === 'yearly' ? '#00C853' : 'rgba(0,200,83,0.2)',
                color: billing === 'yearly' ? 'white' : '#00C853',
              }}
            >
              Save 20%
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
