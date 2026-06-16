import { Check, X } from 'lucide-react';

const comparisonData = [
  { feature: 'Users', starter: 'Up to 5', growth: 'Unlimited', enterprise: 'Unlimited', highlight: false },
  { feature: 'Integrations', starter: '3', growth: '15', enterprise: 'Unlimited', highlight: false },
  { feature: 'Core workflow intelligence', starter: true, growth: true, enterprise: true, highlight: false },
  { feature: 'Basic analytics', starter: true, growth: true, enterprise: true, highlight: false },
  { feature: 'AI routing', starter: false, growth: true, enterprise: true, highlight: true },
  { feature: 'Custom playbooks', starter: false, growth: true, enterprise: true, highlight: true },
  { feature: 'Team analytics', starter: false, growth: true, enterprise: true, highlight: false },
  { feature: 'Priority support', starter: false, growth: true, enterprise: true, highlight: true },
  { feature: 'Community support', starter: true, growth: false, enterprise: false, highlight: false },
  { feature: 'SSO & SAML', starter: false, growth: false, enterprise: true, highlight: false },
  { feature: 'Dedicated success manager', starter: false, growth: false, enterprise: true, highlight: false },
  { feature: 'Custom AI models', starter: false, growth: false, enterprise: true, highlight: false },
  { feature: 'SLA guarantee', starter: false, growth: false, enterprise: true, highlight: false },
  { feature: 'Audit logs', starter: false, growth: false, enterprise: true, highlight: false },
  { feature: 'On-premise option', starter: false, growth: false, enterprise: true, highlight: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') {
    return <span className="font-body text-sm text-navy/80">{value}</span>;
  }
  return value ? (
    <Check size={18} className="text-success" />
  ) : (
    <X size={18} className="text-navy/30" />
  );
}

export default function PricingComparison() {
  return (
    <section className="bg-white" style={{ padding: '100px 0' }}>
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        <h2
          className="mb-12 text-center font-display text-navy"
          style={{
            fontSize: 'clamp(28px, 3vw, 40px)',
            fontWeight: 700,
          }}
        >
          Compare all features
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-navy/10">
                <th className="py-4 pr-6 text-left font-body text-sm font-semibold text-navy/60">Feature</th>
                <th className="px-4 py-4 text-center font-body text-sm font-semibold text-navy/60">Starter</th>
                <th className="px-4 py-4 text-center font-body text-sm font-semibold text-signal">Growth</th>
                <th className="px-4 py-4 text-center font-body text-sm font-semibold text-navy/60">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-navy/5 transition-colors hover:bg-navy/[0.02] ${
                    row.highlight ? 'bg-signal/[0.04]' : i % 2 === 0 ? 'bg-white' : 'bg-ice/50'
                  }`}
                >
                  <td className="py-3.5 pr-6 font-body text-sm font-semibold text-navy">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex justify-center">
                      <Cell value={row.starter} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex justify-center">
                      <Cell value={row.growth} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex justify-center">
                      <Cell value={row.enterprise} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
