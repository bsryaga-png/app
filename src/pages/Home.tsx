import Hero from '@/sections/Hero';
import ProblemSolution from '@/sections/ProblemSolution';
import PlatformFeatures from '@/sections/PlatformFeatures';
import ProductEcosystem from '@/sections/ProductEcosystem';
import Metrics from '@/sections/Metrics';
import Integrations from '@/sections/Integrations';
import BlogTeaser from '@/sections/BlogTeaser';
import CTABanner from '@/sections/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <PlatformFeatures />
      <ProductEcosystem />
      <Metrics />
      <Integrations />
      <BlogTeaser />
      <CTABanner />
    </>
  );
}
