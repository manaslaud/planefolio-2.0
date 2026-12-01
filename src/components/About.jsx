import { GITHUB_URL, LINKEDIN_URL } from "../constants";
import { usePlay } from "../contexts/Play";
import { ArrowRight, ArrowUpRight } from "./Icons";

const skills = [
  {
    group: "Backend & Data Engineering",
    items: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "ClickHouse",
      "Redis",
      "Python",
    ],
  },
  {
    group: "Frontend & Full-Stack",
    items: [
      "React",
      "Next.js",
      "Strapi",
      "JavaScript",
      "Tailwind CSS",
      "Firebase",
    ],
  },
  {
    group: "Infrastructure & DevOps",
    items: ["Docker", "Kubernetes", "AWS", "Vercel", "Git", "CI/CD"],
  },
  {
    group: "Blockchain & Web3",
    items: [
      "Ethereum",
      "EVM",
      "Solidity",
      "Hardhat",
      "IPFS",
      "Blockchain Indexing",
    ],
  },
];

export const About = () => {
  const { setPlay, setActivePage } = usePlay();

  const startFlight = () => {
    setActivePage(null);
    setPlay(true);
  };

  return (
    <>
      <div className="page__intro">
        <h2 className="page__heading">
          <em>Manas</em> Laud
        </h2>
        <p className="page__tagline">Full-stack software engineer.</p>
      </div>

      <section className="about">
        <div className="about__image-wrap">
          <img
            className="about__image"
            src="/images/about.jpg"
            alt="Manas Laud"
            loading="lazy"
          />
          <span className="project-card__badge">
            <span className="intro__badge-dot" /> Available for projects
          </span>
        </div>

        <ol className="about__body">
          <li className="about__stop">
            <p className="about__lead">
              I build backend services, data pipelines, and the apps on top of
              them.
            </p>
            <p className="project-card__description">
              I work across the stack, from APIs, databases, and infrastructure
              to the interfaces people use, and I care most about systems that
              stay fast and reliable as they grow. I'm currently a software
              engineer at Luganodes.
            </p>
          </li>
          <li className="about__stop">
            <div className="about__actions">
              <a
                className="project-card__cta about__cta"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="project-card__cta-main">
                  Let's talk <ArrowUpRight />
                </span>
                <span className="project-card__cta-sub">LinkedIn</span>
              </a>
              <a
                className="project-card__cta about__cta"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="project-card__cta-main">
                  GitHub <ArrowUpRight />
                </span>
                <span className="project-card__cta-sub">@manaslaud</span>
              </a>
            </div>
          </li>
        </ol>
      </section>

      <h3 className="page__subheading">Toolkit</h3>
      <div className="services">
        {skills.map((s) => (
          <div className="services__card" key={s.group}>
            <span className="project-card__meta-label">{s.group}</span>
            <div className="project-card__tags">
              {s.items.map((item) => (
                <span className="project-card__tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="page__cta-row">
        <button className="explore" onClick={startFlight}>
          Take the flight ✈
        </button>
        <button
          className="page__ghost-btn"
          onClick={() => setActivePage("work")}
        >
          View my work <ArrowRight />
        </button>
      </div>
    </>
  );
};
