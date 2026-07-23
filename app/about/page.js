export const metadata = {
  title: 'About — Christian Bastidas',
  description:
    'AI-native senior software engineer and systems architect specialized in high-performance backends, cloud infrastructure, and intelligent automation pipelines.',
};

export default function About() {
  return (
    <>
      <header className="page-hero wrap">
        <h1>
          About <span className="grad">me</span>
        </h1>
        <p>
          AI-native senior software engineer and systems architect, specialized
          in high-performance backends, cloud infrastructure, and intelligent
          automation pipelines.
        </p>
      </header>

      <section className="section wrap bio">
        <p>
          I&apos;m Christian, a full-stack developer who builds products end to
          end — from database schema and API design through to the interface
          someone actually clicks on. Over the past several years I&apos;ve
          focused on Next.js applications, distributed backends, and, more
          recently, weaving large language models into real production
          workflows rather than demos.
        </p>
        <p>
          I care about systems that stay fast and legible as they grow: clear
          data models, observable services, and interfaces that don&apos;t make
          the user think. I work closely with founders and small teams who
          need someone who can own architecture decisions and still ship the
          UI polish that makes a product feel finished.
        </p>
        <p>
          Outside of client work, I spend time experimenting with agentic
          workflows, retrieval pipelines, and developer tooling — most of
          which eventually finds its way into paid projects.
        </p>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Skills &amp; stack</h2>
          <p>Tools I reach for most, grouped by where they sit in the stack.</p>
        </div>
        <div className="skills-grid">
          <div className="skill-cat">
            <h3>Frontend</h3>
            <div className="tags">
              <span>Next.js</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
              <span>Framer Motion</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>Backend</h3>
            <div className="tags">
              <span>Node.js</span>
              <span>Express</span>
              <span>PostgreSQL</span>
              <span>Redis</span>
              <span>GraphQL</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>AI &amp; automation</h3>
            <div className="tags">
              <span>OpenAI API</span>
              <span>Claude API</span>
              <span>LangChain</span>
              <span>Vector DBs</span>
              <span>RAG pipelines</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>Cloud &amp; DevOps</h3>
            <div className="tags">
              <span>AWS</span>
              <span>Docker</span>
              <span>Vercel</span>
              <span>GitHub Actions</span>
              <span>Terraform</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Experience</h2>
          <p>A brief history of where I&apos;ve worked and what I was responsible for.</p>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="period">2024 — Present</div>
            <h3>Senior Full-Stack Engineer</h3>
            <div className="role-meta">Independent / Freelance</div>
            <p>
              Design and build AI-native SaaS products for early-stage
              startups — owning architecture decisions end to end and
              shipping LLM-driven features into production, not just
              prototypes.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">2022 — 2024</div>
            <h3>Full-Stack Developer</h3>
            <div className="role-meta">Company name — Logistics tech</div>
            <p>
              Built and scaled a logistics coordination platform serving
              thousands of daily active users; led a migration that cut
              median page load time significantly.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">2020 — 2022</div>
            <h3>Backend Developer</h3>
            <div className="role-meta">Company name — SaaS</div>
            <p>
              Designed a microservices architecture and led the migration
              from a legacy monolith to cloud infrastructure, improving
              deploy frequency and uptime.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">2019 — 2020</div>
            <h3>Junior Developer</h3>
            <div className="role-meta">Company name</div>
            <p>
              First professional role. Contributed to internal tooling and QA
              automation while ramping up on production engineering
              practices.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
