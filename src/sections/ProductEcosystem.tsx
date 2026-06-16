import { Radio, GitBranch, Zap, Users } from 'lucide-react';
import { useScrollReveal, useStaggerReveal } from '@/hooks/useScrollReveal';

const products = [
  {
    accent: '#2B7FFF',
    icon: Radio,
    title: 'Signal Ingestion',
    desc: 'Capture events from every tool your team uses. No manual entry, no missed updates.',
    metric: '50+ Integrations',
  },
  {
    accent: '#9B8AF5',
    icon: GitBranch,
    title: 'Intelligent Router',
    desc: 'AI-driven classification, prioritization, and routing. Work reaches the right person at the right time.',
    metric: 'Sub-2min Triage',
  },
  {
    accent: '#00B8A9',
    icon: Zap,
    title: 'Execution Engine',
    desc: 'Automate repetitive workflows, approvals, and cross-tool synchronization with visual playbooks.',
    metric: '10x Faster Cycles',
  },
  {
    accent: '#FF6B6B',
    icon: Users,
    title: 'Team Intelligence',
    desc: 'Real-time workload visibility, capacity planning, and performance insights across teams.',
    metric: '30% More Output',
  },
];

export default function ProductEcosystem() {
  const labelRef = useScrollReveal<HTMLSpanElement>({ y: 20 });
  const headlineRef = useScrollReveal<HTMLHeadingElement>({ y: 30, delay: 0.1 });
  const bodyRef = useScrollReveal<HTMLParagraphElement>({ y: 30, delay: 0.2 });
  const gridRef = useStaggerReveal<HTMLDivElement>('.product-card', {
    y: 60,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
    start: 'top 80%',
  });

  return (
    <section id="product" className="bg-ice" style={{ padding: '140px 0' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="text-center">
          <span
            ref={labelRef}
            className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal"
          >
            PRODUCT
          </span>
          <h2
            ref={headlineRef}
            className="font-display text-navy"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            One platform. Four intelligent layers.
          </h2>
          <p
            ref={bodyRef}
            className="mx-auto mt-4 font-body text-navy/60"
            style={{
              fontSize: 'clamp(18px, 1.6vw, 22px)',
              maxWidth: '560px',
            }}
          >
            FlowPilot connects every part of your team's operating system.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {products.map((p) => (
            <div
              key={p.title}
              className="product-card group cursor-pointer rounded-2xl bg-white p-8 shadow-sm-custom transition-all duration-300 hover:-translate-y-2 hover:shadow-lg-custom"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: p.accent }}
              >
                <p.icon size={24} className="text-white" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-navy">{p.title}</h3>
              <p className="mt-2 font-body text-base leading-relaxed text-navy/60">
                {p.desc}
              </p>
              <p
                className="mt-6 font-mono text-xs uppercase tracking-widest"
                style={{ color: p.accent }}
              >
                {p.metric}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
