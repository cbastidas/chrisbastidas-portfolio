export const metadata = {
  title: 'Work — Christian Bastidas',
  description: 'A showcase of web applications, platforms, and AI-native products.',
};

const projects = [
  {
    title: 'LogiFlow',
    tags: ['Next.js', 'Postgres', 'WebSockets'],
    year: '2025',
    description:
      'Real-time logistics coordination platform: dispatch, routing, and live shipment tracking for a regional delivery fleet. Cut average dispatch time from minutes to seconds with a live map view.',
  },
  {
    title: 'InsightGPT',
    tags: ['LangChain', 'RAG', 'Pinecone'],
    year: '2025',
    description:
      'AI-powered document assistant that lets teams ask natural-language questions over thousands of internal PDFs and wikis, with citations back to source.',
  },
  {
    title: 'NovaCommerce',
    tags: ['Next.js', 'Stripe', 'Multi-tenant'],
    year: '2024',
    description:
      'Headless storefront builder for small commerce brands — themeable checkout, inventory sync, and a lightweight CMS built for non-technical merchants.',
  },
  {
    title: 'PulseBoard',
    tags: ['Node.js', 'D3', 'WebSockets'],
    year: '2024',
    description:
      'Real-time analytics dashboard streaming live operational metrics to non-technical stakeholders, with alerting on anomalies.',
  },
  {
    title: 'AutoPilot Ops',
    tags: ['Claude API', 'Queues', 'Automation'],
    year: '2023',
    description:
      'Workflow automation engine where LLM agents triage incoming requests, draft responses, and escalate edge cases to a human reviewer.',
  },
  {
    title: 'StudioKit',
    tags: ['React', 'Storybook', 'Design systems'],
    year: '2023',
    description:
      'Internal design system and component library adopted across three product teams, reducing UI inconsistencies and shipping time.',
  },
];

export default function Work() {
  return (
    <>
      <header className="page-hero wrap">
        <h1>
          My <span className="grad">work</span>
        </h1>
        <p>
          A showcase of web applications, platforms, and AI-native products —
          ranging from logistics tooling to SaaS.
        </p>
      </header>

      <section className="section wrap">
        <div className="project-grid">
          {projects.map((project) => (
            <div className="card" key={project.title}>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="meta">
                <span>{project.year}</span>
                <a href="#">View project →</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
