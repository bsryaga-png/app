export default function BlogHero() {
  return (
    <section className="relative bg-navy pt-32" style={{ minHeight: '50vh', paddingBottom: '80px' }}>
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-16">
        <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-signal">
          BLOG
        </span>
        <h1
          className="font-display text-white"
          style={{
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          Insights on workflow intelligence
        </h1>
        <p
          className="mx-auto mt-4 font-body text-white/70"
          style={{
            fontSize: 'clamp(18px, 1.6vw, 22px)',
            maxWidth: '560px',
          }}
        >
          Strategies, research, and product updates from the FlowPilot team.
        </p>
      </div>
    </section>
  );
}
