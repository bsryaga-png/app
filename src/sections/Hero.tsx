import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronDown } from 'lucide-react';
import { useFieldLines } from '@/hooks/useFieldLines';
import gsap from 'gsap';
import { splitTextToSpans } from '@/lib/utils';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useFieldLines(canvasRef);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tl = gsap.timeline();

    if (badgeRef.current) {
      gsap.set(badgeRef.current, { opacity: 0, y: 20 });
      tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.8 });
    }

    if (headlineRef.current) {
      splitTextToSpans(headlineRef.current, 'chars');
      const chars = headlineRef.current.querySelectorAll('span span');
      gsap.fromTo(
        chars,
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.02, ease: 'power3.out', delay: 1.0 }
      );
    }

    if (subRef.current) {
      gsap.set(subRef.current, { opacity: 0 });
      tl.to(subRef.current, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.4);
    }

    if (ctaRef.current) {
      gsap.set(ctaRef.current, { opacity: 0 });
      tl.to(ctaRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 1.6);
    }

    if (scrollRef.current) {
      gsap.set(scrollRef.current, { opacity: 0 });
      tl.to(scrollRef.current, { opacity: 1, duration: 0.6 }, 2.0);
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Field Lines Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 0 }}
      />

      {/* Video Layer */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/videos/hero-bg-loop.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,31,63,0.4) 0%, rgba(0,31,63,0.85) 70%, #001F3F 100%)',
          }}
        />
      </div>

      {/* Text Content */}
      <div
        className="relative z-10 mx-auto flex flex-col items-center px-6 text-center"
        style={{ maxWidth: '900px' }}
      >
        {/* YC Badge */}
        <div
          ref={badgeRef}
          className="mb-6 inline-flex items-center gap-2 rounded-pill px-4 py-2"
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-white/80">
            Backed by Y Combinator (W25)
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-white"
          style={{
            fontSize: 'clamp(44px, 5.5vw, 76px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            textShadow: '0 4px 32px rgba(0,0,0,0.15)',
          }}
        >
          AI-Powered Workflow Intelligence
        </h1>

        {/* Sub-headline */}
        <p
          ref={subRef}
          className="mt-5 font-body text-white/70"
          style={{
            fontSize: 'clamp(22px, 2.2vw, 30px)',
            fontWeight: 500,
            lineHeight: 1.3,
            maxWidth: '640px',
          }}
        >
          FlowPilot AI unblocks your team, automates the routine, and connects the tools you already use.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/pricing"
            className="rounded-pill bg-signal px-9 py-4 font-body text-base font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-signal-bright hover:shadow-glow"
          >
            Get Early Access
          </Link>
          <button
            className="inline-flex items-center gap-2 rounded-pill px-9 py-4 font-body text-base font-semibold text-white transition-all duration-200 hover:border-white/40"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.25)',
            }}
          >
            <Play size={14} fill="white" />
            Watch Product Tour
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-white/30">
          Scroll to explore
        </span>
        <ChevronDown className="animate-pulse-soft text-white/40" size={20} />
      </div>
    </section>
  );
}
