import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';

export default function BlogFeatured() {
  return (
    <section className="bg-ice" style={{ padding: '80px 0' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <Link
          to="/blog"
          className="group block overflow-hidden rounded-2xl bg-white shadow-sm-custom transition-all duration-300 hover:shadow-md-custom"
        >
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="relative h-64 overflow-hidden md:col-span-3 md:h-auto" style={{ minHeight: '320px' }}>
              <img
                src="/images/blog-featured.jpg"
                alt="Featured article"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(90deg, transparent 60%, rgba(0,31,63,0.3) 100%)',
                }}
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:col-span-2 md:p-12">
              <span className="font-mono text-xs uppercase tracking-widest text-signal">
                Featured
              </span>
              <h2
                className="mt-3 font-display text-2xl font-bold text-navy transition-colors group-hover:text-signal md:text-3xl"
                style={{ lineHeight: 1.2 }}
              >
                The Science of Flow: How We Built a Real-Time Workflow Intelligence Engine
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-navy/60">
                A deep dive into the architecture behind FlowPilot's signal processing pipeline — from event ingestion to AI-powered routing decisions in under 100ms.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-1.5 font-mono text-xs text-navy/40">
                  <Clock size={12} />
                  12 min read
                </div>
                <span className="font-mono text-xs text-navy/40">Jan 15, 2025</span>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold text-signal transition-colors group-hover:text-signal-bright">
                Read article
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
