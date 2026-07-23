export const metadata = {
  title: 'Projects — Christian Bastidas',
  description:
    'Platforms, websites, automations, and integrations built for affiliate networks and marketing operations.',
};

const categories = [
  {
    name: 'Platforms & products',
    description:
      'Full-stack platforms running real affiliate and marketing operations in production.',
    projects: [
      {
        title: 'LinkDesk',
        tags: ['Next.js', 'Traffic APIs', 'Automation'],
        description:
          'An affiliate link console that connects to multiple traffic-control APIs to generate affiliate links in monthly batches. Links are evergreen, stable, and fully automated — no manual affiliate-platform management required, and no dead links between cycles.',
        meta: 'Platform',
        href: 'https://linkdesk.zaplyauto.site/',
      },
      {
        title: 'Neat Affiliates',
        tags: ['Next.js', 'Supabase', 'FastAPI'],
        description:
          'A full affiliate program platform for the iGaming sector: multi-brand, multi-commission, multi-signup and multi-login, with per-brand terms and conditions. Signup forms connect directly into affiliate management systems, backed by Supabase and a FastAPI backend, and fully editable through an author-style admin CMS.',
        meta: 'Platform',
        href: 'https://neat-affiliates-nextjs.vercel.app/',
      },
      {
        title: 'SuperAff',
        tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Railway'],
        description:
          'A multi-language, multi-brand, multi-platform affiliate control system built for acquisition and retention. Includes a configurable attribution policy and a real-time, multi-attribution commission calculation engine. Hosted on Railway under a custom domain.',
        meta: 'Platform',
        href: 'https://admin.superaff.online/',
      },
      {
        title: 'GenLogs',
        tags: ['React', 'Google Maps API', 'Traffic APIs'],
        description:
          'A user-facing view connected to a traffic-control API and Google Maps, built for on-demand tracking and control of heavy-haul freight vehicles.',
        meta: 'Platform',
        href: 'https://genlogs-frontend-lyart.vercel.app/',
      },
    ],
  },
  {
    name: 'Marketing websites',
    description: 'Front-end builds for iGaming, hospitality, and comparison marketing.',
    projects: [
      {
        title: 'Casino Comparator',
        tags: ['Next.js', 'iGaming'],
        description:
          'A welcome-offer comparator for online casinos, built to help players quickly compare bonuses across brands.',
        meta: 'Website',
        href: 'https://casino-comparator.vercel.app/',
      },
      {
        title: 'Comfort 13-47',
        tags: ['React', 'Hospitality'],
        description: 'Website for a luxury hotel in Cali, Colombia.',
        meta: 'Website',
        href: 'https://comfort13-47.vercel.app/',
      },
      {
        title: 'Spin & Win Prelander',
        tags: ['iGaming', 'Dynamic CTA'],
        description:
          'A spin-and-win prelander for iGaming campaigns, with a dynamic call-to-action that adapts to the featured game.',
        meta: 'Website',
        href: 'https://games-spin-prelander3-v3.vercel.app/',
      },
    ],
  },
  {
    name: 'Automations',
    description:
      'Backend workflows that remove manual ops work, wired into Slack, Monday.com, and the platforms above.',
    projects: [
      {
        title: 'Blocked-domain auto-replacement',
        tags: ['n8n', 'Monday.com', 'Slack'],
        description:
          'Automatically replaces blocked marketing domains directly on the affiliate platform. Tracks state in Monday.com and sends Slack notifications on every swap — runs entirely on n8n.',
        meta: 'Automation',
      },
      {
        title: 'Affiliate reporting pipeline',
        tags: ['n8n', 'BigQuery', 'Google Sheets', 'Looker Studio'],
        description:
          'Pulls affiliate reports and pushes them into BigQuery and Google Sheets to power a multi-channel Looker Studio view, with Slack notifications on every run.',
        meta: 'Automation',
      },
      {
        title: 'Meta Business Manager email pipeline',
        tags: ['n8n', 'Meta CAPI', 'Data pipeline'],
        description:
          'Reads inbox activity across multiple Meta Business Manager accounts and feeds it into a data pipeline that merges Meta CAPI with multiple traffic-management platforms.',
        meta: 'Automation',
      },
    ],
  },
  {
    name: 'Integrations',
    description: 'Third-party product integrations wired into reporting and alerting.',
    projects: [
      {
        title: 'DataForSEO → Tableau',
        tags: ['DataForSEO', 'Tableau', 'SEO'],
        description: 'SERP report analysis powered by DataForSEO, visualized in Tableau.',
        meta: 'Integration',
      },
      {
        title: 'Ahrefs multi-affiliate alerts',
        tags: ['Ahrefs', 'Automation'],
        description:
          'Multi-affiliate notification system triggered by Ahrefs after domain blocks, keeping every affected partner alerted in real time.',
        meta: 'Integration',
      },
      {
        title: 'GA4 retention analytics',
        tags: ['GA4', 'Analytics'],
        description:
          'GA4-driven interpretation of marketing campaign performance at the retention level.',
        meta: 'Integration',
      },
    ],
  },
];

export default function Work() {
  return (
    <>
      <header className="page-hero wrap">
        <h1>
          My <span className="grad">projects</span>
        </h1>
        <p>
          Platforms, websites, automations, and integrations built for
          affiliate networks and marketing operations.
        </p>
      </header>

      {categories.map((category) => (
        <section className="section wrap" key={category.name}>
          <div className="section-head">
            <h2>{category.name}</h2>
            <p>{category.description}</p>
          </div>
          <div className="project-grid">
            {category.projects.map((project) => (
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
                  <span>{project.meta}</span>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      Visit live →
                    </a>
                  ) : (
                    <span>Internal tool</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
