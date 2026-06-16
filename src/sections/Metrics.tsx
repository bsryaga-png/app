import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '@/hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { value: 12000, suffix: '+', label: 'Teams Active', color: '#2B7FFF', display: '12K+' },
  { value: 4500000, suffix: '', label: 'Workflows Executed', color: '#2B7FFF', display: '4.5M' },
  { value: 38, suffix: '%', label: 'Avg. Productivity Lift', color: '#00C853', display: '38%' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', color: '#2B7FFF', display: '99.9%' },
];

const clients = ['Meridian', 'Catalyst', 'Vector Labs', 'Nexus Health', 'Forge AI', 'Atlas Cloud', 'Prism Data', 'Horizon'];

export default function Metrics() {
  const numbersRef = useRef<HTMLDivElement>(null);
  const labelRef = useScrollReveal<HTMLSpanElement>({ y: 20 });
  const headlineRef = useScrollReveal<HTMLHeadingElement>({ y: 30, delay: 0.1 });
  const logosRef = useScrollReveal<HTMLDivElement>({ y: 30, delay: 0.3 });

  useEffect(() => {
    if (!numbersRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const items = numbersRef.current.querySelectorAll('.metric-number');

    items.forEach((el) => {
      const target = parseInt(el.getAttribute('data-value') || '0', 10);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          const suffix = el.getAttribute('data-suffix') || '';
          const display = el.getAttribute('data-display') || '';
          if (display) {
            el.textContent = display;
          } else if (target >= 1000000) {
            el.textContent = (obj.val / 1000000).toFixed(1) + 'M' + suffix;
          } else if (target >= 1000) {
            el.textContent = (obj.val / 1000).toFixed(0) + 'K' + suffix;
          } else {
            el.textContent = Math.round(obj.val) + suffix;
          }
        },
      });
    });
  }, []);

  return (
    <section className="bg-navy" style={{ padding: '100px 0' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="text-center">
          <span
            ref={labelRef}
            className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal"
          >
            IMPACT
          </span>
          <h2
            ref={headlineRef}
            className="font-display text-white"
            style={{
              fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
            }}
          >
            Trusted by high-performing teams
          </h2>
        </div>

        {/* Metrics */}
        <div
          ref={numbersRef}
          className="mt-12 flex flex-wrap items-center justify-center gap-12 md:gap-16"
        >
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div
                className="metric-number font-display text-4xl font-bold md:text-5xl"
                style={{ color: m.color }}
                data-value={m.value}
                data-suffix={m.suffix}
                data-display={m.display}
              >
                {m.display}
              </div>
              <div className="mt-2 font-body text-sm text-white/60">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div
          ref={logosRef}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-10"
        >
          {clients.map((name) => (
            <span
              key={name}
              className="font-mono text-xs uppercase tracking-widest text-white/50 transition-opacity hover:text-white/80"
              style={{ letterSpacing: '0.05em' }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
