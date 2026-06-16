import { Link } from 'react-router-dom';

const productLinks = [
  'Signal Ingestion',
  'Intelligent Router',
  'Execution Engine',
  'Team Intelligence',
  'Security & Compliance',
  'Pricing',
  'Changelog',
];

const resourceLinks = [
  'Documentation',
  'API Reference',
  'Community',
  'Blog',
  'Case Studies',
  'Support',
];

const companyLinks = [
  'About',
  'Careers',
  'Contact',
  'Press Kit',
  'Legal',
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep" style={{ paddingTop: '80px', paddingBottom: '48px' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-signal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                </svg>
              </div>
              <span className="font-display text-lg font-bold text-white">FlowPilot AI</span>
            </div>
            <p className="mb-3 font-body text-sm text-white/50" style={{ maxWidth: '280px' }}>
              Workflow intelligence for modern teams.
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-white/30">
              Backed by Y Combinator
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-white/40">Product</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <Link to="/" className="font-body text-sm text-white/50 transition-colors hover:text-white/90">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-white/40">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link}>
                  <Link to="/blog" className="font-body text-sm text-white/50 transition-colors hover:text-white/90">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-white/40">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <Link to="/" className="font-body text-sm text-white/50 transition-colors hover:text-white/90">
                    {link}
                    {link === 'Careers' && (
                      <span className="ml-2 rounded-pill bg-signal/20 px-2 py-0.5 font-mono text-[10px] text-signal">
                        We're hiring
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 md:flex-row"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <p className="font-mono text-xs text-white/30">
            &copy; 2025 FlowPilot AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/" className="font-mono text-xs text-white/30 transition-colors hover:text-white/70">
              Privacy
            </Link>
            <span className="text-white/10">&middot;</span>
            <Link to="/" className="font-mono text-xs text-white/30 transition-colors hover:text-white/70">
              Terms
            </Link>
            <span className="text-white/10">&middot;</span>
            <Link to="/" className="font-mono text-xs text-white/30 transition-colors hover:text-white/70">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
