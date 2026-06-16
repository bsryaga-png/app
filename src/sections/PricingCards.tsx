import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/useScrollReveal';

interface PricingCardsProps {
  billing: 'monthly' | 'yearly';
}

const plans = [
  {
    name: 'Starter',
    badge: 'Free Forever',
    badgeStyle: { bg: 'rgba(43,127,255,0.1)', color: '#2B7FFF' },
    price: { monthly: '$0', yearly: '$0' },
    description: 'For individuals and small teams getting started.',
    features: [
      { text: 'Up to 5 users', included: true },
      { text: '3 integrations', included: true },
      { text: 'Core workflow intelligence', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Community support', included: true },
      { text: 'Custom playbooks', included: false },
      { text: 'Priority support', included: false },
      { text: 'Team analytics', included: false },
    ],
    cta: 'Get Started',
    ctaStyle: 'outline' as const,
    highlight: false,
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    badgeStyle: { bg: '#2B7FFF', color: '#FFFFFF' },
    price: { monthly: '$29', yearly: '$23' },
    description: 'For growing teams that need more power and flexibility.',
    features: [
      { text: 'Unlimited users', included: true },
      { text: '15 integrations', included: true },
      { text: 'Advanced AI routing', included: true },
      { text: 'Custom playbooks', included: true },
      { text: 'Priority support', included: true },
      { text: 'Team analytics', included: true },
      { text: 'SSO & SAML', included: false },
      { text: 'Dedicated success manager', included: false },
    ],
    cta: 'Start Free Trial',
    ctaStyle: 'filled' as const,
    highlight: true,
  },
  {
    name: 'Enterprise',
    badge: 'Contact Sales',
    badgeStyle: { bg: '#E1E8F0', color: 'rgba(0,31,63,0.6)' },
    price: { monthly: 'Custom', yearly: 'Custom' },
    description: 'For large organizations with advanced security and compliance needs.',
    features: [
      { text: 'Everything in Growth', included: true },
      { text: 'Unlimited integrations', included: true },
      { text: 'SSO & SAML', included: true },
      { text: 'Dedicated success manager', included: true },
      { text: 'Custom AI models', included: true },
      { text: 'SLA guarantee', included: true },
      { text: 'On-premise option', included: true },
      { text: 'Audit logs', included: true },
    ],
    cta: 'Contact Sales',
    ctaStyle: 'outline-dark' as const,
    highlight: false,
  },
];

export default function PricingCards({ billing }: PricingCardsProps) {
  const gridRef = useStaggerReveal<HTMLDivElement>('.pricing-card', {
    y: 40,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
    start: 'top 80%',
  });

  return (
    <section className="bg-ice" style={{ padding: '0 0 100px' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
          style={{ alignItems: 'start' }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card relative rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.highlight ? 'shadow-glow md:-mt-6' : 'shadow-sm-custom hover:shadow-md-custom'
              }`}
              style={plan.highlight ? { border: '2px solid #2B7FFF' } : {}}
            >
              {/* Badge */}
              <span
                className="mb-4 inline-block rounded-pill px-3 py-1 font-mono text-xs uppercase tracking-widest"
                style={{
                  background: plan.badgeStyle.bg,
                  color: plan.badgeStyle.color,
                }}
              >
                {plan.badge}
              </span>

              <h3 className="font-display text-2xl font-bold text-navy">{plan.name}</h3>
              <p className="mt-2 font-body text-sm text-navy/60">{plan.description}</p>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold text-navy">
                  {plan.price[billing]}
                </span>
                {plan.price[billing] !== 'Custom' && (
                  <span className="font-body text-sm text-navy/50">/user/mo</span>
                )}
              </div>

              {/* Features */}
              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-3">
                    {f.included ? (
                      <Check size={18} className="mt-0.5 flex-shrink-0 text-success" />
                    ) : (
                      <X size={18} className="mt-0.5 flex-shrink-0 text-navy/30" />
                    )}
                    <span
                      className={`font-body text-sm ${
                        f.included ? 'text-navy/80' : 'text-navy/40'
                      }`}
                    >
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                {plan.ctaStyle === 'filled' ? (
                  <Link
                    to="/"
                    className="block rounded-pill bg-signal py-3.5 text-center font-body text-sm font-semibold text-white transition-all duration-200 hover:bg-signal-bright hover:shadow-glow hover:scale-[1.02]"
                  >
                    {plan.cta}
                  </Link>
                ) : plan.ctaStyle === 'outline-dark' ? (
                  <Link
                    to="/"
                    className="block rounded-pill border-2 border-navy/20 py-3.5 text-center font-body text-sm font-semibold text-navy transition-all duration-200 hover:border-navy/40 hover:bg-navy/5"
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <Link
                    to="/"
                    className="block rounded-pill border-2 border-signal py-3.5 text-center font-body text-sm font-semibold text-signal transition-all duration-200 hover:bg-signal/5"
                  >
                    {plan.cta}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
