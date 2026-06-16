import { useState } from 'react';
import PricingHero from '@/sections/PricingHero';
import PricingCards from '@/sections/PricingCards';
import PricingComparison from '@/sections/PricingComparison';
import PricingFAQ from '@/sections/PricingFAQ';
import CTABanner from '@/sections/CTABanner';

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <>
      <PricingHero billing={billing} setBilling={setBilling} />
      <PricingCards billing={billing} />
      <PricingComparison />
      <PricingFAQ />
      <CTABanner />
    </>
  );
}
