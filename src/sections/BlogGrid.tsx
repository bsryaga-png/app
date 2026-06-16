import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/useScrollReveal';

const allArticles = [
  {
    image: '/images/blog-strategy.jpg',
    category: 'Strategy',
    title: 'How 200 Teams Reclaimed 10 Hours a Week',
    excerpt: 'We analyzed workflow data from 200 product teams. The patterns were striking — and the fix simpler than expected.',
    readTime: '7 min',
    date: 'Dec 28, 2024',
  },
  {
    image: '/images/blog-product.jpg',
    category: 'Product',
    title: 'Introducing Predictive Sprint Alerts',
    excerpt: 'FlowPilot now surfaces delivery risks three days before they become blockers. Here\'s how it works.',
    readTime: '5 min',
    date: 'Dec 20, 2024',
  },
  {
    image: '/images/blog-research.jpg',
    category: 'AI Research',
    title: 'The Knowledge Graph Behind FlowPilot',
    excerpt: 'Every conversation, decision, and action connects into an organizational memory. Here\'s the architecture.',
    readTime: '9 min',
    date: 'Dec 12, 2024',
  },
  {
    image: '/images/blog-strategy.jpg',
    category: 'Strategy',
    title: 'Building a Metrics-Driven Engineering Culture',
    excerpt: 'How to move from gut-feel decisions to data-informed engineering leadership without losing velocity.',
    readTime: '8 min',
    date: 'Dec 5, 2024',
  },
  {
    image: '/images/blog-product.jpg',
    category: 'Product',
    title: 'Workflow Automation: Lessons from 1M Executions',
    excerpt: 'What we learned analyzing a million automated workflows — the patterns, pitfalls, and best practices.',
    readTime: '6 min',
    date: 'Nov 28, 2024',
  },
  {
    image: '/images/blog-research.jpg',
    category: 'AI Research',
    title: 'Multi-Agent Coordination at Scale',
    excerpt: 'Our approach to building a coordination layer that lets multiple AI agents collaborate on complex workflows.',
    readTime: '11 min',
    date: 'Nov 20, 2024',
  },
  {
    image: '/images/blog-strategy.jpg',
    category: 'Strategy',
    title: 'The Hidden Cost of Context Switching',
    excerpt: 'Our research shows engineers lose 23% of productive time to context switching. Here is how to fix it.',
    readTime: '7 min',
    date: 'Nov 14, 2024',
  },
  {
    image: '/images/blog-product.jpg',
    category: 'Product',
    title: 'Slack to Jira: Closing the Feedback Loop',
    excerpt: 'How FlowPilot bridges the gap between Slack conversations and Jira tickets without manual copy-paste.',
    readTime: '5 min',
    date: 'Nov 7, 2024',
  },
  {
    image: '/images/blog-research.jpg',
    category: 'AI Research',
    title: 'BERT to GPT: Our LLM Journey',
    excerpt: 'How we evolved our NLP pipeline from BERT-based classifiers to GPT-powered reasoning engines.',
    readTime: '10 min',
    date: 'Oct 30, 2024',
  },
];

export default function BlogGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;
  const totalPages = Math.ceil((allArticles.length - 3) / articlesPerPage) + 1;

  // Skip first 3 as they're in the featured + top row
  const pageArticles = allArticles.slice(3 + (currentPage - 1) * articlesPerPage, 3 + currentPage * articlesPerPage);

  const gridRef = useStaggerReveal<HTMLDivElement>('.blog-grid-card', {
    y: 40,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    start: 'top 85%',
  });

  return (
    <section className="bg-white" style={{ padding: '80px 0 120px' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Top 3 articles row */}
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {allArticles.slice(0, 3).map((article) => (
            <Link
              key={article.title}
              to="/blog"
              className="group block overflow-hidden rounded-2xl bg-white shadow-sm-custom transition-all duration-300 hover:shadow-md-custom"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(0,31,63,0.4) 100%)',
                  }}
                />
              </div>
              <div className="p-5">
                <span className="font-mono text-xs uppercase tracking-widest text-signal">
                  {article.category}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-navy transition-colors group-hover:text-signal">
                  {article.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-navy/60 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center gap-1 font-mono text-xs text-navy/40">
                    <Clock size={11} />
                    {article.readTime}
                  </div>
                  <span className="font-mono text-xs text-navy/40">{article.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Paginated grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {pageArticles.map((article) => (
            <Link
              key={article.title}
              to="/blog"
              className="blog-grid-card group block overflow-hidden rounded-2xl bg-white shadow-sm-custom transition-all duration-300 hover:shadow-md-custom"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(0,31,63,0.4) 100%)',
                  }}
                />
              </div>
              <div className="p-5">
                <span className="font-mono text-xs uppercase tracking-widest text-signal">
                  {article.category}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-navy transition-colors group-hover:text-signal">
                  {article.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-navy/60 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center gap-1 font-mono text-xs text-navy/40">
                    <Clock size={11} />
                    {article.readTime}
                  </div>
                  <span className="font-mono text-xs text-navy/40">{article.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 text-navy/50 transition-all hover:bg-navy/5 disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg font-body text-sm font-medium transition-all ${
                page === currentPage
                  ? 'bg-signal text-white'
                  : 'border border-navy/10 text-navy/60 hover:bg-navy/5'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 text-navy/50 transition-all hover:bg-navy/5 disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
