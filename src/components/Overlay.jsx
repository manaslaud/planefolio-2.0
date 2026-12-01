import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";
import { GITHUB_URL, LINKEDIN_URL } from "../constants";
import { usePlay } from "../contexts/Play";

const STACK = ["Next.js", "Typescript", "K8S", "Docker", "Web3"];

const ArrowUpRight = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 11L11 3M11 3H4.5M11 3V9.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Overlay = () => {
  const { progress } = useProgress();
  const { play, end, setPlay, setEnd, hasScroll, setActivePage } = usePlay();
  const [menuOpen, setMenuOpen] = useState(false);
  const loaded = progress === 100;

  useEffect(() => {
    if (play) setMenuOpen(false);
  }, [play]);

  const skipToEnd = () => {
    setMenuOpen(false);
    setPlay(true);
    setEnd(true);
  };

  const goToPage = (page) => {
    setMenuOpen(false);
    setActivePage(page);
  };

  return (
    <div
      className={`overlay ${play ? "overlay--disable" : ""} ${
        hasScroll ? "overlay--scrolled" : ""
      }`}
    >
      <div className={`loader ${loaded ? "loader--disappear" : ""}`} />

      {/* START SCREEN */}
      {loaded && (
        <section className={`intro ${play ? "intro--disappear" : ""}`}>
          <div className="intro__cloud intro__cloud--a" />
          <div className="intro__cloud intro__cloud--b" />
          <div className="intro__cloud intro__cloud--c" />
          <div className="intro__cloud intro__cloud--d" />

          <nav className="intro__nav">
            <div className="intro__brand">
              <span className="intro__brand-mark">M</span>
              <span className="intro__brand-name">MANAS LAUD</span>
            </div>
            <div className="intro__links">
              <button onClick={() => setActivePage("work")}>Work</button>
              <button onClick={() => setActivePage("about")}>About</button>
              <button onClick={() => setActivePage("projects")}>
                Projects
              </button>
              <button onClick={() => setActivePage("blog")}>Blog</button>
              <button onClick={() => setActivePage("docs")}>Docs</button>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                Contact
              </a>
              <button className="intro__links-skip" onClick={skipToEnd}>
                Skip to end →
              </button>
            </div>
            <button
              className={`intro__menu-toggle ${
                menuOpen ? "intro__menu-toggle--open" : ""
              }`}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="intro-mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </nav>

          <div
            id="intro-mobile-menu"
            className={`intro__menu ${menuOpen ? "intro__menu--open" : ""}`}
          >
            <button onClick={() => goToPage("work")}>Work</button>
            <button onClick={() => goToPage("about")}>About</button>
            <button onClick={() => goToPage("projects")}>Projects</button>
            <button onClick={() => goToPage("blog")}>Blog</button>
            <button onClick={() => goToPage("docs")}>Docs</button>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              Contact
            </a>
            <button className="intro__links-skip" onClick={skipToEnd}>
              Skip to end →
            </button>
          </div>

          <div className="intro__hero">
            <span className="intro__badge">
              <span className="intro__badge-dot" />
              Available for projects
            </span>

            <h1 className="intro__title">
              Building immersive
              <br />
              <em>experiences</em> for the web.
            </h1>

            <p className="intro__subtitle">
              Software engineer passionate about building reliable, scalable
              systems at the intersection of blockchain infrastructure, backend
              engineering, and full-stack development.
            </p>

            <button className="explore" onClick={() => setPlay(true)}>
              Start the journey
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 3V13M8 13L4 9M8 13L12 9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <ul className="intro__stack">
              {STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* IN-FLIGHT UI */}
      <button
        className={`flight-skip ${play && !end ? "flight-skip--visible" : ""}`}
        onClick={skipToEnd}
      >
        Skip to end →
      </button>

      <p
        className={`flight-hint ${
          play && !hasScroll && !end ? "flight-hint--visible" : ""
        }`}
      >
        <span className="flight-hint__chevron" aria-hidden="true" />
        Scroll to fly
      </p>

      <div
        className={`flight-progress ${
          play && !end ? "flight-progress--visible" : ""
        }`}
      >
        <div className="flight-progress__fill" />
      </div>

      {/* END SCREEN */}
      <div className={`outro ${end ? "outro--appear" : ""}`}>
        <div className="outro__card">
          <div className="outro__meta">
            <span>End of the flight</span>
            <span>Thanks for visiting</span>
          </div>

          <h2 className="outro__heading">That's the journey.</h2>
          <h3 className="outro__subheading">What's next?</h3>
          <p className="outro__text">
            Have an interesting project in mind? I'd love to hear about it.
          </p>

          <a
            className="outro__cta"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let's talk <ArrowUpRight />
          </a>

          <div className="outro__links">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
            <button onClick={() => setActivePage("projects")}>
              All projects <ArrowUpRight />
            </button>
            <button onClick={() => setActivePage("work")}>
              Work <ArrowUpRight />
            </button>
            <button onClick={() => setActivePage("about")}>
              About <ArrowUpRight />
            </button>
            <button onClick={() => setActivePage("docs")}>
              Docs <ArrowUpRight />
            </button>
            <button onClick={() => window.location.reload()}>
              Back to takeoff ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
