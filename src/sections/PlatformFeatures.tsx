import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '@/hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { num: '01', title: 'Unified Signal Layer', desc: 'Ingest events from Slack, Jira, GitHub, Salesforce, and more. Every action becomes a structured signal.', accent: '#2B7FFF' },
  { num: '02', title: 'Intelligent Routing', desc: 'AI classifies urgency, assigns owners, and routes work to the right person without manual triage.', accent: '#9B8AF5' },
  { num: '03', title: 'Smart Scheduling', desc: 'Tasks surface at the optimal moment based on workload, priority, and historical team patterns.', accent: '#00B8A9' },
  { num: '04', title: 'Execution Engine', desc: 'Automate approvals, status updates, and cross-tool sync with configurable playbooks.', accent: '#FF6B6B' },
  { num: '05', title: 'Knowledge Graph', desc: 'Every decision, conversation, and action links into a searchable organizational memory.', accent: '#2B7FFF' },
  { num: '06', title: 'Team Intelligence', desc: 'Understand workload distribution, identify bottlenecks, and optimize team capacity.', accent: '#9B8AF5' },
  { num: '07', title: 'Predictive Alerts', desc: 'Surface risks before they block delivery — stale tickets, overloaded team members, missing dependencies.', accent: '#00B8A9' },
  { num: '08', title: 'Connected Ecosystem', desc: 'Deep integrations with 50+ tools. FlowPilot speaks your team\'s language natively.', accent: '#FF6B6B' },
];

export default function PlatformFeatures() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useRef(false);

  const labelRef = useScrollReveal<HTMLSpanElement>({ y: 20 });
  const headlineRef = useScrollReveal<HTMLHeadingElement>({ y: 30, delay: 0.1 });
  const bodyRef = useScrollReveal<HTMLParagraphElement>({ y: 30, delay: 0.2 });

  useEffect(() => {
    isMobile.current = window.innerWidth < 768;
    if (isMobile.current || !gridRef.current || !wrapperRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const grid = gridRef.current;
    const gridItems = gsap.utils.toArray<HTMLElement>('.grid__item');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: 'center center',
          end: '+=250%',
          pin: grid.parentNode as HTMLElement,
          scrub: 0.5,
        },
      });

      tl.fromTo(
        grid,
        {
          transformOrigin: '50% 150%',
          filter: 'contrast(120%) brightness(100%)',
        },
        {
          rotationY: -70,
          rotationX: 70,
          filter: 'contrast(65%) brightness(30%)',
          ease: 'none',
        }
      );

      tl.fromTo(
        gridItems,
        {
          transformOrigin: '50% 0%',
          z: -3000,
        },
        {
          z: 2000,
          stagger: 0.03,
          ease: 'none',
        },
        0
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" className="relative bg-navy" style={{ padding: 0 }}>
      {/* Section Intro */}
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 text-center lg:px-16">
        <span ref={labelRef} className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal">
          PLATFORM
        </span>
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
          See how FlowPilot thinks
        </h2>
        <p
          ref={bodyRef}
          className="mx-auto mt-4 font-body text-white/70"
          style={{
            fontSize: 'clamp(18px, 1.6vw, 22px)',
            maxWidth: '560px',
          }}
        >
          From signal to action. Four intelligent layers that turn team noise into organized flow.
        </p>
      </div>

      {/* 3D Perspective Grid */}
      <div ref={wrapperRef} className="features-wrapper relative" style={{ height: '100vh', overflow: 'hidden', display: 'grid' }}>
        <div
          ref={gridRef}
          className="grid place-items-center"
          style={{
            width: '100%',
            perspective: '1000px',
            gridTemplateColumns: 'repeat(4, minmax(80px, 1fr))',
            gridTemplateRows: 'repeat(2, 25vw)',
          }}
        >
          {features.map((f) => (
            <div
              key={f.num}
              className="grid__item"
              style={{
                background: '#FFFFFF',
                aspectRatio: '2 / 3',
                borderRadius: '16px',
                width: '40vw',
                minWidth: '300px',
                maxWidth: '500px',
                padding: '40px',
                position: 'relative',
              }}
            >
              <div
                className="absolute left-0 right-0 top-0 h-1"
                style={{ backgroundColor: f.accent, borderRadius: '16px 16px 0 0' }}
              />
              <span
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: 'rgba(43,127,255,0.3)' }}
              >
                {f.num}
              </span>
              <h3
                className="mt-4 font-display"
                style={{
                  color: '#001F3F',
                  fontSize: '24px',
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                {f.title}
              </h3>
              <p
                className="mt-3 font-body"
                style={{
                  color: 'rgba(0,31,63,0.6)',
                  fontSize: '15px',
                  lineHeight: 1.55,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
