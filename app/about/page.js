export const metadata = {
  title: 'Job Experience — Christian Bastidas',
  description:
    'AI Solutions Architect, full-stack developer, and marketing product specialist building platforms for affiliate and marketing ecosystems.',
};

export default function About() {
  return (
    <>
      <header className="page-hero wrap">
        <h1>
          Job <span className="grad">experience</span>
        </h1>
        <p>
          AI Solutions Architect, full-stack developer, and marketing product
          specialist — I build the platforms and pipelines that keep
          affiliate and marketing operations running.
        </p>
      </header>

      <section className="section wrap bio">
        <p>
          From managing mission-critical IT infrastructure to architecting
          autonomous AI workflows, my career has been defined by one goal:
          optimization. I&apos;m Christian, a full-stack developer, AI
          automations engineer, and marketing product specialist. Over the
          past several years I&apos;ve built the backend platforms,
          automations, and frontend systems that power affiliate networks and
          marketing operations across iGaming, logistics, and hospitality —
          from Next.js consoles and FastAPI backends to n8n pipelines that
          remove manual work entirely.
        </p>
        <p>
          I don&apos;t just ship interfaces — I own the full stack of a
          product: database design, API architecture, attribution and
          commission logic, and the automations that keep marketing
          operations running without someone babysitting a spreadsheet.
          Recent work spans multi-brand affiliate CMS platforms, real-time
          commission engines, and pipelines that connect Meta, Google, and
          affiliate-tracking systems into a single source of truth.
        </p>
        <p>
          I work closely with marketing and affiliate teams who need someone
          who moves fluidly between infrastructure, product, and growth —
          someone who understands both the API and the business it serves.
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
              <span>React</span>
              <span>Next.js</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>Backend &amp; data</h3>
            <div className="tags">
              <span>Python</span>
              <span>PHP</span>
              <span>SQL</span>
              <span>WordPress</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>Automation &amp; AI</h3>
            <div className="tags">
              <span>n8n</span>
              <span>Claude Code</span>
              <span>Prompt engineering</span>
            </div>
          </div>
          <div className="skill-cat">
            <h3>Infrastructure &amp; DevOps</h3>
            <div className="tags">
              <span>Docker</span>
              <span>Kubernetes</span>
              <span>CI/CD</span>
              <span>AWS</span>
              <span>Cloudflare</span>
              <span>DNS management</span>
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
            <div className="period">May 2026 — Present</div>
            <h3>Product Marketing Specialist</h3>
            <div className="role-meta">CircleDesk — San Ġiljan, Malta</div>
            <p>
              Moved from automation engineering into product marketing at
              CircleDesk, applying the same systems thinking to positioning,
              messaging, and go-to-market for the platform.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">May 2024 — May 2026</div>
            <h3>Acquisition Automations Specialist</h3>
            <div className="role-meta">CircleDesk — Saint Julian&apos;s, Malta</div>
            <p>
              Designed and orchestrated intelligent automation ecosystems at
              the intersection of LLM integration, API orchestration, and
              cloud architecture. Architected cloud infrastructure and data
              pipelines syncing CRMs with AI-driven middleware at 99.9%
              uptime, and integrated n8n, Make, and Zapier to turn support
              tickets into self-healing workflows — cutting manual
              intervention by 35%.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">Apr 2022 — Apr 2023</div>
            <h3>Tech Support CRM &amp; AI Automations</h3>
            <div className="role-meta">Melonn — Colombia</div>
            <p>
              Scaled a multi-platform e-commerce architecture connecting CRMs
              and warehouse management systems, and re-engineered the
              Jira/Zendesk service desk with automated routing and
              self-service triggers — cutting response time 80%, from 15
              minutes to 3. Built Python and SQL automation frameworks that
              shifted the team from reactive reporting to proactive
              operational intelligence.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">Jan 2022 — Dec 2022</div>
            <h3>Technical Operations Specialist</h3>
            <div className="role-meta">Cárgalo Colombia — Miami, Florida</div>
            <p>
              Architected the technical data infrastructure behind the
              company&apos;s growth strategy: ETL pipelines and self-validating
              automation frameworks in Python and SQL that guaranteed 100%
              data accuracy for C-level decisions, plus automated
              lead-scoring and attribution logic to accelerate the sales
              funnel.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">Jan 2020 — Dec 2021</div>
            <h3>Technical Compliance &amp; Operations Coordinator</h3>
            <div className="role-meta">Celsia Energía — Bogotá, Colombia</div>
            <p>
              Led technical projects and cross-functional teams to streamline
              operations and improve system reliability, and kept technical
              documentation and processes consistent across the
              organization.
            </p>
          </div>
          <div className="timeline-item">
            <div className="period">Jul 2017 — Jun 2018</div>
            <h3>Information Technology Specialist</h3>
            <div className="role-meta">Siemens — Bogotá, Colombia</div>
            <p>Started my technical career in IT support and infrastructure.</p>
          </div>
        </div>
      </section>
    </>
  );
}
