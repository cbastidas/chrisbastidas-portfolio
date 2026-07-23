export const metadata = {
  title: 'About — Christian Bastidas',
  description:
    'Full-stack developer, AI automations engineer, and marketing product specialist building platforms for affiliate and marketing ecosystems.',
};

export default function About() {
  return (
    <>
      <header className="page-hero wrap">
        <h1>
          About <span className="grad">me</span>
        </h1>
        <p>
          Full-stack developer, AI automations engineer, and marketing product
          specialist — I build the platforms and pipelines that keep
          affiliate and marketing operations running.
        </p>
      </header>

      <section className="section wrap bio">
        <p>
          I&apos;m Christian, a full-stack developer, AI automations engineer,
          and marketing product specialist. Over the past several years
          I&apos;ve built the backend platforms, automations, and frontend
          systems that power affiliate networks and marketing operations
          across iGaming, logistics, and hospitality — from Next.js consoles
          and FastAPI backends to n8n pipelines that remove manual work
          entirely.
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
        <div className="note-card">
          <p>
            Full work history is being finalized for this page. In the
            meantime, the complete timeline — companies, roles, and dates —
            is up to date on LinkedIn.
          </p>
          <a
            href="https://linkedin.com/in/chrisbastidas93"
            target="_blank"
            rel="noopener noreferrer"
          >
            View full experience on LinkedIn →
          </a>
        </div>
      </section>
    </>
  );
}
