import ContactButton from '../components/ContactButton';

export default function Home() {
  return (
    <>
      <header className="hero wrap">
        <div className="eyebrow">● Full-stack · AI automations · Marketing platforms</div>
        <h1>
          Building the infrastructure behind{' '}
          <span className="grad">affiliate &amp; marketing</span> ecosystems.
        </h1>
        <p className="sub">
          I&apos;m Christian — a full-stack developer, AI automations engineer, and
          marketing product specialist. I design and ship the platforms,
          integrations, and automations that keep affiliate networks, iGaming
          programs, and marketing operations running end to end.
        </p>
        <div className="ctas">
          <a className="btn btn-primary" href="/work">
            View my work
          </a>
          <ContactButton className="btn btn-ghost">Get in touch</ContactButton>
        </div>
      </header>

      <div className="wrap strip">
        <span className="skill">Next.js</span>
        <span className="skill">Python</span>
        <span className="skill">FastAPI</span>
        <span className="skill">n8n</span>
        <span className="skill">PostgreSQL</span>
        <span className="skill">AWS</span>
        <span className="skill">Docker</span>
        <span className="skill">Claude Code</span>
      </div>

      <section className="section wrap">
        <div className="section-head">
          <h2>Selected work</h2>
          <p>
            Platforms running in production for affiliate networks, iGaming
            programs, and marketing operations.
          </p>
        </div>
        <div className="project-grid">
          <div className="card">
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Automation</span>
            </div>
            <h3>LinkDesk</h3>
            <p>
              An affiliate link console connected to multiple traffic-control
              APIs, generating evergreen affiliate links in monthly batches —
              no manual platform management, ever.
            </p>
            <div className="meta">
              <span>Platform</span>
              <a href="https://linkdesk.zaplyauto.site/" target="_blank" rel="noopener noreferrer">
                Visit live →
              </a>
            </div>
          </div>
          <div className="card">
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Supabase</span>
            </div>
            <h3>Neat Affiliates</h3>
            <p>
              A multi-brand iGaming affiliate program: multi-commission,
              multi-signup, multi-login, all editable through an author-style
              admin CMS.
            </p>
            <div className="meta">
              <span>Platform</span>
              <a
                href="https://neat-affiliates-nextjs.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live →
              </a>
            </div>
          </div>
          <div className="card">
            <div className="tag-row">
              <span className="tag">FastAPI</span>
              <span className="tag">PostgreSQL</span>
            </div>
            <h3>SuperAff</h3>
            <p>
              A multi-brand affiliate control platform with a real-time,
              multi-attribution commission engine built for acquisition and
              retention.
            </p>
            <div className="meta">
              <span>Platform</span>
              <a href="https://admin.superaff.online/" target="_blank" rel="noopener noreferrer">
                Visit live →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
