import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Clock, FileBarChart, Route } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { splitTextToSpans } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    icon: Eye,
    title: 'Fragmented Visibility',
    desc: 'Critical updates lost across Slack, Jira, and email',
  },
  {
    icon: Clock,
    title: 'Approval Bottlenecks',
    desc: 'Decisions stuck in invisible queues',
  },
  {
    icon: FileBarChart,
    title: 'Manual Reporting',
    desc: 'Hours spent copying data between dashboards',
  },
  {
    icon: Route,
    title: 'Workflow Drift',
    desc: 'Teams create shadow processes to work around broken systems',
  },
];

export default function ProblemSolution() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const labelRef = useScrollReveal<HTMLSpanElement>({ y: 20, duration: 0.3 });
  const bodyRef = useScrollReveal<HTMLParagraphElement>({ y: 30, duration: 0.5, delay: 0.2 });
  const visualRef = useScrollReveal<HTMLDivElement>({ y: 40, duration: 0.8, start: 'top 80%' });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !headlineRef.current) return;

    splitTextToSpans(headlineRef.current, 'words');
    const words = headlineRef.current.querySelectorAll('span');

    gsap.fromTo(
      words,
      { opacity: 0.1 },
      {
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: headlineRef.current,
          start: 'top 85%',
          end: 'bottom 50%',
          scrub: true,
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const items = listRef.current.querySelectorAll('.problem-item');
    const tl = gsap.fromTo(
      items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative bg-navy"
      style={{ padding: '140px 0' }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Text Column */}
          <div>
            <span
              ref={labelRef}
              className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal"
            >
              THE PROBLEM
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
              Why teams lose 12+ hours every week
            </h2>

            <p
              ref={bodyRef}
              className="mt-6 max-w-[480px] font-body text-white/70"
              style={{
                fontSize: 'clamp(18px, 1.6vw, 22px)',
                fontWeight: 500,
                lineHeight: 1.45,
              }}
            >
              Status updates scattered across five tools. Approvals buried in email threads. Tickets
              that slip through the cracks. Your team's best hours go to searching, syncing, and
              chasing — not shipping.
            </p>

            <div ref={listRef} className="mt-10 space-y-6">
              {problems.map((item) => (
                <div key={item.title} className="problem-item flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: 'rgba(43,127,255,0.1)' }}
                  >
                    <item.icon size={18} className="text-signal" />
                  </div>
                  <div>
                    <h4
                      className="font-body text-lg font-semibold text-white"
                      style={{ lineHeight: 1.3 }}
                    >
                      {item.title}
                    </h4>
                    <p className="mt-1 font-body text-sm text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div ref={visualRef} className="flex items-center justify-center">
            <svg
              viewBox="0 0 500 400"
              className="w-full"
              style={{ maxWidth: '500px' }}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Central Signal Blue node */}
              <circle cx="250" cy="200" r="24" fill="#2B7FFF" opacity="0.9" />
              <circle cx="250" cy="200" r="36" fill="#2B7FFF" opacity="0.2">
                <animate attributeName="r" values="36;44;36" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.1;0.2" dur="3s" repeatCount="indefinite" />
              </circle>

              {/* Fragmented nodes with connecting lines */}
              {/* Top left lavender */}
              <circle cx="80" cy="60" r="12" fill="#9B8AF5" opacity="0.3" />
              <line x1="92" y1="72" x2="226" y2="176" stroke="rgba(155,138,245,0.15)" strokeWidth="1" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" values="0;8" dur="2s" repeatCount="indefinite" />
              </line>

              {/* Top right coral */}
              <circle cx="420" cy="80" r="10" fill="#FF6B6B" opacity="0.3" />
              <line x1="410" y1="90" x2="274" y2="176" stroke="rgba(255,107,107,0.15)" strokeWidth="1" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" values="8;0" dur="2.5s" repeatCount="indefinite" />
              </line>

              {/* Left sage */}
              <circle cx="60" cy="200" r="14" fill="#7FB069" opacity="0.3" />
              <line x1="74" y1="200" x2="226" y2="200" stroke="rgba(127,176,105,0.15)" strokeWidth="1">
                <animate attributeName="opacity" values="0.15;0.3;0.15" dur="3s" repeatCount="indefinite" />
              </line>

              {/* Bottom left */}
              <circle cx="100" cy="340" r="8" fill="#9B8AF5" opacity="0.25" />
              <line x1="108" y1="332" x2="230" y2="222" stroke="rgba(155,138,245,0.12)" strokeWidth="1" strokeDasharray="4 4" />

              {/* Bottom right */}
              <circle cx="400" cy="320" r="11" fill="#00B8A9" opacity="0.3" />
              <line x1="389" y1="309" x2="274" y2="222" stroke="rgba(0,184,169,0.15)" strokeWidth="1" />

              {/* Right coral */}
              <circle cx="450" cy="180" r="9" fill="#FF6B6B" opacity="0.25" />
              <line x1="441" y1="185" x2="274" y2="194" stroke="rgba(255,107,107,0.12)" strokeWidth="1" strokeDasharray="4 4" />

              {/* Top center */}
              <circle cx="250" cy="40" r="10" fill="#7FB069" opacity="0.2" />
              <line x1="250" y1="50" x2="250" y2="176" stroke="rgba(127,176,105,0.12)" strokeWidth="1" />

              {/* Small accent dots */}
              <circle cx="180" cy="120" r="5" fill="#2B7FFF" opacity="0.2" />
              <circle cx="320" cy="140" r="6" fill="#2B7FFF" opacity="0.15" />
              <circle cx="160" cy="280" r="4" fill="#9B8AF5" opacity="0.2" />
              <circle cx="340" cy="260" r="5" fill="#00B8A9" opacity="0.2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
