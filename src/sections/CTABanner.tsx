import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function CTABanner() {
  const headlineRef = useScrollReveal<HTMLHeadingElement>({ y: 30 });
  const bodyRef = useScrollReveal<HTMLParagraphElement>({ y: 30, delay: 0.1 });
  const ctaRef = useScrollReveal<HTMLDivElement>({ y: 20, delay: 0.3 });

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: '#2B7FFF',
        padding: '140px 0',
      }}
    >
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(74,148,255,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-2xl px-6 text-center lg:px-16">
        <h2
          ref={headlineRef}
          className="font-display text-white"
          style={{
            fontSize: 'clamp(36px, 4vw, 56px)',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
          }}
        >
          Ready to unblock your team?
        </h2>
        <p
          ref={bodyRef}
          className="mx-auto mt-4 font-body text-white/80"
          style={{
            fontSize: 'clamp(18px, 1.6vw, 22px)',
            maxWidth: '520px',
          }}
        >
          Join 12,000+ teams already using FlowPilot AI. Early access is free during our YC batch
          period.
        </p>

        <div ref={ctaRef} className="mt-8">
          <Link
            to="/pricing"
            className="inline-block rounded-pill bg-white px-12 py-4 font-body text-base font-bold text-signal transition-all duration-300 hover:scale-[1.03] hover:bg-ice hover:shadow-lg"
          >
            Get Early Access
          </Link>
          <p className="mt-4 font-mono text-xs text-white/50">
            No credit card required. Setup in under 5 minutes.
          </p>
        </div>
      </div>
    </section>
  );
}
