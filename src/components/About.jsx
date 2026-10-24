import { GITHUB_URL, LINKEDIN_URL } from "../constants";
import { usePlay } from "../contexts/Play";

const skills = [
  {
    group: "Blockchain & Web3",
    items: ["Ethereum", "EVM", "Solidity", "Hardhat", "IPFS", "Blockchain Indexing"],
  },
  {
    group: "Backend & Data Engineering",
    items: ["TypeScript", "Node.js", "PostgreSQL", "ClickHouse", "Redis", "Python"],
  },
  {
    group: "Frontend & Full-Stack",
    items: ["React", "Next.js", "Strapi", "JavaScript", "Tailwind CSS", "Firebase"],
  },
  {
    group: "Infrastructure & DevOps",
    items: ["Docker", "Kubernetes", "AWS", "Vercel", "Git", "CI/CD"],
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
        <span className="page__eyebrow">About / Me</span>
        <h2 className="page__heading">
          Hello there, I'm <em>Manas</em>.
        </h2>
        <p className="page__tagline">
          Creative web developer crafting immersive experiences.
        </p>
      </div>

      <section className="about glass-card">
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

        <div className="about__body">
          <p className="about__lead">
            I'm a creative web developer interested in technologies like
            Three.js and WebGL to create immersive web experiences.
          </p>
          <p className="project-card__description">
            I also take interest in data analysis and web3 technologies — from
            Solidity smart contracts to IPFS-backed storage. This very site is
            a scroll-driven flight built with React Three Fiber.
          </p>

          <div className="about__actions">
            <a
              className="project-card__cta about__cta"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="project-card__cta-main">Let's talk ↗</span>
              <span className="project-card__cta-sub">LinkedIn</span>
            </a>
            <a
              className="project-card__cta about__cta"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="project-card__cta-main">GitHub ↗</span>
              <span className="project-card__cta-sub">@manaslaud</span>
            </a>
          </div>
        </div>
      </section>

      <h3 className="page__subheading">Toolkit</h3>
      <div className="services">
        {skills.map((s) => (
          <div className="services__card glass-card" key={s.group}>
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
          View my work →
        </button>
      </div>
    </>
  );
};
