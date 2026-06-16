import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/useScrollReveal';

const articles = [
  {
    image: '/images/blog-strategy.jpg',
    category: 'Strategy',
    title: 'How 200 Teams Reclaimed 10 Hours a Week',
    excerpt: 'We analyzed workflow data from 200 product teams. The patterns were striking — and the fix simpler than expected.',
    readTime: '7 min',
  },
  {
    image: '/images/blog-product.jpg',
    category: 'Product',
    title: 'Introducing Predictive Sprint Alerts',
    excerpt: 'FlowPilot now surfaces delivery risks three days before they become blockers. Here\'s how it works.',
    readTime: '5 min',
  },
  {
    image: '/images/blog-research.jpg',
    category: 'AI Research',
    title: 'The Knowledge Graph Behind FlowPilot',
    excerpt: 'Every conversation, decision, and action connects into an organizational memory. Here\'s the architecture.',
    readTime: '9 min',
  },
];

export default function BlogTeaser() {
  const labelRef = useStaggerReveal<HTMLDivElement>('.blog-label', { y: 20, duration: 0.3 });
  const gridRef = useStaggerReveal<HTMLDivElement>('.blog-card', {
    y: 40,
    duration: 0.6,
    stagger: 0.12,
    ease: 'power2.out',
    start: 'top 80%',
  });

  return (
    <section className="bg-white" style={{ padding: '140px 0' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div ref={labelRef} className="text-center">
          <span className="blog-label mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal">
            INSIGHTS
          </span>
          <h2
            className="blog-label font-display text-navy"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Latest on workflow intelligence
          </h2>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {articles.map((article) => (
            <Link
              key={article.title}
              to="/blog"
              className="blog-card group block overflow-hidden rounded-2xl bg-white shadow-sm-custom transition-all duration-300 hover:shadow-md-custom"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 40%, rgba(0,31,63,0.5) 100%)',
                  }}
                />
              </div>
              <div className="p-6">
                <span className="font-mono text-xs uppercase tracking-widest text-signal">
                  {article.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-navy transition-colors group-hover:text-signal">
                  {article.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-navy/60">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-1.5 font-mono text-xs text-navy/40">
                  <Clock size={12} />
                  {article.readTime} read
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-body text-base font-semibold text-signal transition-colors hover:text-signal-bright"
          >
            Read all insights
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
