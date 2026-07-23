export default function Home() {
  return (
    <>
      <header className="hero wrap">
        <div className="eyebrow">● Building intelligent software</div>
        <h1>
          Full-stack systems for <span className="grad">AI-native</span> products.
        </h1>
        <p className="sub">
          Full-stack developer specialized in Next.js and applied AI — designing
          backends, platforms, and interfaces that hold up under real use. Recent
          work spans logistics platforms, SaaS products, and AI-native tools.
        </p>
        <div className="ctas">
          <a className="btn btn-primary" href="/work">
            View my work
          </a>
          <a className="btn btn-ghost" href="/about#contact">
            Get in touch
          </a>
        </div>
      </header>

      <div className="wrap strip">
        <span className="skill">Next.js</span>
        <span className="skill">TypeScript</span>
        <span className="skill">Node.js</span>
        <span className="skill">LLM integrations</span>
        <span className="skill">PostgreSQL</span>
        <span className="skill">AWS</span>
      </div>

      <section className="section wrap">
        <div className="section-head">
          <h2>Selected work</h2>
          <p>
            A few recent projects — logistics platforms, SaaS products, and
            AI-native tools shipped end to end.
          </p>
        </div>
        <div className="project-grid">
          <div className="card">
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Postgres</span>
            </div>
            <h3>LogiFlow</h3>
            <p>
              Real-time logistics coordination platform used to route and track
              shipments across a regional fleet.
            </p>
            <div className="meta">
              <span>2025</span>
              <a href="/work">Case study →</a>
            </div>
          </div>
          <div className="card">
            <div className="tag-row">
              <span className="tag">LangChain</span>
              <span className="tag">RAG</span>
            </div>
            <h3>InsightGPT</h3>
            <p>
              AI-powered document assistant that answers questions over large
              internal knowledge bases.
            </p>
            <div className="meta">
              <span>2025</span>
              <a href="/work">Case study →</a>
            </div>
          </div>
          <div className="card">
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Stripe</span>
            </div>
            <h3>NovaCommerce</h3>
            <p>
              Headless, multi-tenant storefront builder for small commerce
              brands, from checkout to CMS.
            </p>
            <div className="meta">
              <span>2024</span>
              <a href="/work">Case study →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
