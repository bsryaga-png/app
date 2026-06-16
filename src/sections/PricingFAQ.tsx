import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/useScrollReveal';

const faqs = [
  {
    q: 'How does the 14-day free trial work?',
    a: 'Start a Growth plan trial with full access to all features — no credit card required. At the end of 14 days, choose a plan or downgrade to the free Starter tier.',
  },
  {
    q: 'Can I change plans at any time?',
    a: 'Yes. Upgrade or downgrade your plan at any time from your account settings. Prorated charges or credits will be applied automatically.',
  },
  {
    q: 'What happens when I exceed my user limit?',
    a: "On Starter, you'll need to upgrade to Growth for additional users. Growth and Enterprise plans have no user limits.",
  },
  {
    q: 'Do you offer refunds?',
    a: "We offer a 30-day money-back guarantee on annual plans. Monthly plans can be cancelled anytime and you'll retain access until the end of the billing period.",
  },
  {
    q: 'Is my data secure?',
    a: 'FlowPilot is SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Enterprise plans include additional security controls.',
  },
  {
    q: 'What integrations are included?',
    a: 'Starter includes 3 integrations of your choice. Growth includes 15. Enterprise includes unlimited integrations, plus access to our API for custom connections.',
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useStaggerReveal<HTMLDivElement>('.faq-item', {
    y: 30,
    duration: 0.5,
    stagger: 0.08,
    ease: 'power2.out',
    start: 'top 85%',
  });

  return (
    <section className="bg-ice" style={{ padding: '100px 0' }}>
      <div className="mx-auto max-w-4xl px-6 lg:px-16">
        <h2
          className="mb-12 text-center font-display text-navy"
          style={{
            fontSize: 'clamp(28px, 3vw, 40px)',
            fontWeight: 700,
          }}
        >
          Frequently asked questions
        </h2>

        <div ref={gridRef} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item rounded-xl bg-white shadow-sm-custom"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="font-body text-sm font-semibold text-navy">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-navy/40 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5">
                  <p className="font-body text-sm leading-relaxed text-navy/60">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
