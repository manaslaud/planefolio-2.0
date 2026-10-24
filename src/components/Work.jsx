import { usePlay } from "../contexts/Play";

// Dates follow the resume and your records. Roles that only list a start
// month stay that way — no end date is inferred.
const roles = [
  {
    featured: true,
    org: "Luganodes",
    period: "Aug 2025 – Present",
    link: "https://www.luganodes.com",
    stints: [
      {
        role: "Software Engineer I",
        kind: "Full-time",
        period: "Jun 2026 – Present",
      },
      {
        role: "Software Engineer Intern",
        kind: "Internship",
        period: "Aug 2025 – Jun 2026",
      },
    ],
    description:
      "Production blockchain infrastructure and Web3 applications across Ethereum, Solana, Monad, Polkadot, and other ecosystems.",
    highlights: [
      {
        index: "01",
        title: "Ethereum Indexer",
        tags: ["ClickHouse", "Ethereum", "Reliability"],
        text: "Optimized Ethereum staking indexer handling **216M+ daily attestation-reward rows** and ~750 GB of Postgres data. Hardened HTTP ingestion against rate limits, compression failures, and restarts; migrated reward data to ClickHouse in 100K-row chunks and implemented durable MEV sync cursors. Reduced compressed data growth to **~0.64 GB/day**, targeting **$1,500/month in savings**.",
      },
      {
        index: "02",
        title: "Company Website",
        tags: ["Next.js", "Strapi v5", "SEO", "Vercel"],
        text: "Led the website redesign with marketing and design, shipping a refreshed brand plus performance and SEO gains. Moved the blog to SSG and ISR, cutting Vercel costs from **$50+** to about **$35–40** a month.",
      },
      {
        index: "03",
        title: "Internal Dashboard",
        tags: ["Next.js", "Kubernetes", "PostgreSQL", "Slack Alerts"],
        text: "Maintain the internal dashboard that BD and marketing use to track assets under management across chains, ETH and SOL APR, and staking activity. Built the AuM section and deployed the app and Postgres on Kubernetes behind Tailscale. Scheduled collectors backfill history and send Slack alerts on large stakes and unstakes. I also review changes and mentor interns working on it.",
      },
      {
        index: "04",
        title: "Staking & Indexer Reliability",
        tags: ["Monad", "Ethereum", "Ledger Enterprise", "Polkadot"],
        points: [
          {
            label: "Monad",
            text: "Built an optimized staking service that cut RPC traffic by 70% and load times by 55%.",
          },
          {
            label: "Ethereum",
            text: "Fixed full exits for 0x02 validators, added Ledger Enterprise auth inside a locked-down iframe, and shipped stVaults to mainnet.",
          },
          {
            label: "Polkadot",
            text: "Restored an indexer that had been down for months after the AssetHub migration, in 1–2 days.",
          },
        ],
      },
      {
        index: "05",
        title: "Other Work",
        tags: ["Security", "Maintenance"],
        points: [
          {
            label: "Security",
            text: "Patched Next.js CVEs, ran urgent dependency upgrades",
          },
          {
            label: "Maintenance",
            text: "Handled critical upgrades and reliability fixes across staking apps, chain infrastructure and handled audit reporting related services.",
          },
        ],
      },
    ],
  },
  {
    org: "Toucan Labs",
    period: "May 2025 – Aug 2025",
    role: "Software Engineer",
    kind: "Internship",
    description:
      "Built a hyperlocal social platform that helps neighbors connect, focused on refactoring a legacy codebase for maintainability, backend performance, and security. Led admin dashboard components that influenced a **25–30%** increase in admin satisfaction, and regression pipelines that held a **99%** bug-free release rate. Reduced a shared type dependency by **35%** and deployed GitHub Actions CI/CD that shortened deployment times.",
    tags: ["Vue.js", "Node.js", "Docker", "MongoDB"],
  },
  {
    org: "OneHash",
    period: "Dec 2024 – May 2025",
    role: "Software Engineer Intern",
    kind: "Internship",
    description:
      "Built automation and data-processing systems across customer success and scheduling workflows. Automated data collection and cleaning from **100,000+ Calendly profiles**, saving approximately **20 hours per week** of manual work. Developed cron-based meeting automation to reduce compute spikes by **10%** and improved test coverage across booking and authentication flows to **95%+**.",
    tags: ["Python", "PostgreSQL", "AWS", "RAG"],
  },
  {
    org: "Coffee Writer",
    period: "Apr 2024",
    role: "Software Development Engineer Intern",
    kind: "Internship",
    description:
      "Built and maintained Photoship AI, a Figma plugin, collaborating with cross-functional teams to deliver AI-powered functionality. Engineered secure authentication flows to overcome OAuth limitations and enable third-party integrations. Supported a platform serving **1,300+ users**, with 150+ daily function invocations.",
    tags: ["TypeScript", "Preact.js", "Firebase", "OAuth"],
  },
  {
    org: "VinnovateIT",
    period: "Jan 2024 – Aug 2025",
    role: "Senior Core Member",
    kind: "Full-time",
    link: "https://messit.vinnovateit.com/",
    linkLabel: "Visit MessIT",
    description:
      "Students had no reliable way to check changing mess menus. Led the design and development of the MessIT PWA, now used daily by **10,000+ students**. Gathered requirements with mess representatives and student bodies, then shipped a fast, mobile-first app with real-time menu updates and low-latency delivery across devices.",
    tags: ["Next.js", "PWA", "UI/UX", "Product Thinking"],
  },
  {
    org: "Computer Society of India, VIT",
    period: "May 2023 – Dec 2025",
    stints: [
      {
        role: "Head of Projects",
        kind: "Full-time",
        period: "Dec 2024 – Dec 2025",
        description:
          "Mentored **20+ junior developers** building scalable services, and worked with design, development, and deployment teams to take projects from idea to production.",
      },
      {
        role: "Senior Core",
        kind: "Full-time",
        period: "Jan 2024 – Nov 2024",
        description:
          "Led the Yantra'24 website, a high-performance event platform that drew **300+ attendees** in two months. Coordinated speaker logistics, technical sessions, and registration so the week-long festival ran without friction.",
      },
      {
        role: "Speaker",
        kind: "Hybrid",
        period: "Apr 2024 – Jun 2024",
        description:
          "Co-hosted Flexfox Files, a three-day frontend workshop covering beginner to advanced React and Next.js. Hands-on sessions let **100+ students** apply the material on real projects, with course materials tailored to different learning styles.",
      },
      {
        role: "Junior Core",
        kind: "Full-time",
        period: "May 2023 – Jun 2024",
        description:
          "Led frontend for GraVITas'23, serving **35,000+ users with 99.9% uptime** over the three-day techfest. Built LaserTag'23 slot booking for **1,500+ bookings with zero downtime**, then tightened mobile accessibility and performance from live feedback before launch.",
      },
    ],
    tags: ["Next.js", "React", "Mentorship", "Team Leadership"],
  },
];

const services = [
  {
    title: "Blockchain & Data Infrastructure",
    text: "Building and optimizing blockchain indexers, staking services, and multi-chain data pipelines. Experienced with Ethereum, Monad, large-scale ClickHouse migrations, RPC optimization, data integrity, and production reliability.",
    tags: ["Ethereum", "TypeScript", "ClickHouse", "PostgreSQL"],
  },
  {
    title: "Full-Stack & Platform Engineering",
    text: "Developing production applications, internal dashboards, and backend services. From Next.js and Strapi platforms to distributed services, scheduled data ingestion, and Kubernetes deployments, I take features from implementation through production.",
    tags: ["Next.js", "Node.js", "Kubernetes", "AWS"],
  },
  {
    title: "Web3 Applications & Integrations",
    text: "Engineering staking dApps, smart-contract applications, and secure wallet and authentication integrations. Experienced in resolving critical production issues, navigating restrictive embedded environments, and integrating blockchain systems with enterprise platforms.",
    tags: ["Solidity", "EVM", "Web3", "Security"],
  },
];

const renderCopy = (text) =>
  text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return part;
  });

const paragraphs = (description) =>
  Array.isArray(description) ? description : [description];

export const Work = () => {
  const { setActivePage } = usePlay();

  return (
    <>
      <div className="page__intro">
        <span className="page__eyebrow">
          Work / 01—{String(roles.length).padStart(2, "0")}
        </span>
        <h2 className="page__heading">
          Where I've <em>built</em>
        </h2>
        <p className="page__tagline">
          Infrastructure, internships, and campus platforms.
        </p>
      </div>

      <ol className="timeline">
        {roles.map((item, i) => (
          <li
            className={`timeline__item glass-card${
              item.featured ? " timeline__item--featured" : ""
            }`}
            key={item.org}
          >
            <div className="timeline__side">
              <span className="timeline__index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="timeline__period">{item.period}</span>
            </div>

            <div className="timeline__body">
              <div className="project-card__meta-row">
                <span className="project-card__meta-label">{item.org}</span>
                <span className="timeline__meta-actions">
                  {item.kind && (
                    <span className="project-card__type">{item.kind}</span>
                  )}
                  {item.featured && (
                    <span className="project-card__type">Current</span>
                  )}
                  {item.link && (
                    <a
                      className="timeline__link"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.linkLabel || `Visit ${item.org}`}
                    >
                      ↗
                    </a>
                  )}
                </span>
              </div>

              {item.stints ? (
                <div className="timeline__stints">
                  {item.stints.map((stint) => (
                    <div
                      className={`timeline__stint${
                        stint.description ? " timeline__stint--copy" : ""
                      }`}
                      key={stint.role}
                    >
                      <div className="timeline__stint-head">
                        <h3 className="timeline__stint-role">{stint.role}</h3>
                        <p className="timeline__stint-meta">
                          <span className="timeline__kind">{stint.kind}</span>
                          <span>{stint.period}</span>
                        </p>
                      </div>
                      {stint.description && (
                        <p className="project-card__description">
                          {renderCopy(stint.description)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <h3 className="project-card__title">{item.role}</h3>
              )}

              {item.stats && (
                <div className="timeline__stats">
                  {item.stats.map((stat) => (
                    <div className="timeline__stat" key={stat.label}>
                      <span className="timeline__stat-value">{stat.value}</span>
                      <span className="timeline__stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {item.description &&
                paragraphs(item.description).map((paragraph) => (
                  <p className="project-card__description" key={paragraph}>
                    {renderCopy(paragraph)}
                  </p>
                ))}

              {item.highlights && (
                <div className="timeline__highlights">
                  {item.highlights.map((highlight) => (
                    <article
                      className="timeline__highlight"
                      key={highlight.title}
                    >
                      <div className="timeline__highlight-top">
                        <span className="timeline__highlight-index">
                          {highlight.index}
                        </span>
                        <h4 className="timeline__highlight-title">
                          {highlight.title}
                        </h4>
                      </div>
                      <div className="project-card__tags">
                        {highlight.tags.map((tag) => (
                          <span className="project-card__tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      {highlight.text && (
                        <p className="project-card__description">
                          {renderCopy(highlight.text)}
                        </p>
                      )}
                      {highlight.points && (
                        <ul className="timeline__points">
                          {highlight.points.map((point) => (
                            <li key={point.label}>
                              <strong>{point.label}.</strong> {point.text}
                            </li>
                          ))}
                        </ul>
                      )}
                      {highlight.impact && (
                        <p className="timeline__impact">
                          <span className="timeline__impact-label">Impact</span>
                          {renderCopy(highlight.impact)}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {item.tags && (
                <div className="project-card__tags">
                  {item.tags.map((tag) => (
                    <span className="project-card__tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="page__subheading">What I do</h3>
      <div className="services">
        {services.map((s, i) => (
          <div className="services__card glass-card" key={s.title}>
            <span className="project-card__meta-label">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h4 className="services__title">{s.title}</h4>
            <p className="project-card__description">{s.text}</p>
            {s.tags && (
              <div className="project-card__tags">
                {s.tags.map((tag) => (
                  <span className="project-card__tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="page__cta-row">
        <button className="explore" onClick={() => setActivePage("projects")}>
          See all projects →
        </button>
      </div>
    </>
  );
};
