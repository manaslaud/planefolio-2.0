import { useProgress } from "@react-three/drei";
import { GITHUB_URL, LINKEDIN_URL } from "../constants";
import { usePlay } from "../contexts/Play";
import { ArrowUpRight } from "./Icons";

const STACK = [
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "ClickHouse",
  "Next.js",
  "K8S",
];

const STOPS = [
  { id: "work", name: "Work", sub: "Roles and impact" },
  { id: "about", name: "About", sub: "Bio and toolkit" },
  { id: "projects", name: "Projects", sub: "Selected builds" },
  { id: "blog", name: "Blog", sub: "Notes" },
];

const ArrowDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 2V14M8 14L3 9M8 14L13 9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
    />
  </svg>
);

export const Overlay = () => {
  const { progress } = useProgress();
  const { play, end, setPlay, setEnd, hasScroll, setActivePage } = usePlay();
  const loaded = progress === 100;

  const skipToEnd = () => {
    setPlay(true);
    setEnd(true);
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
          <nav className="intro__nav">
            <div className="intro__brand">
              <span className="intro__brand-mark">M</span>
              <span className="intro__brand-name">Manas Laud</span>
            </div>
            <div className="intro__links">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                Contact
              </a>
              <button className="intro__links-skip" onClick={skipToEnd}>
                Skip to end
              </button>
            </div>
          </nav>

          <div className="intro__hero">
            <h1 className="intro__title">
              Hi, I'm Manas <br />
              <em>Laud</em>.
            </h1>

            <p className="intro__subtitle">
              Software engineer building backend services, data pipelines, and
              the apps on top of them.
            </p>

            <button className="explore" onClick={() => setPlay(true)}>
              <span className="explore__main">Start the journey</span>
              <span className="explore__note">Scroll to fly</span>
              <ArrowDown />
            </button>

            <span className="intro__badge">
              <span className="intro__badge-dot" />
              Available for projects
            </span>

            <ul className="intro__stack" aria-label="Stack">
              {STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <nav className="route" aria-label="Pages">
            <div className="route__terminus">
              <span className="route__dot route__dot--terminus" />
              <span className="route__name">Takeoff</span>
              <span className="route__sub">You are here</span>
            </div>
            <svg
              className="route__jog"
              viewBox="0 0 64 64"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* one path with mitred bends; the stubs overlap the straight runs */}
              <path d="M-24 64H0L64 0H88" />
            </svg>
            <ol className="route__stops">
              {STOPS.map((stop, i) => (
                <li key={stop.id} style={{ "--i": i }}>
                  <button
                    className="route__stop"
                    onClick={() => setActivePage(stop.id)}
                  >
                    <span className="route__dot" />
                    <span className="route__name">{stop.name}</span>
                    <span className="route__sub">{stop.sub}</span>
                  </button>
                </li>
              ))}
              <li style={{ "--i": STOPS.length }}>
                <a
                  className="route__stop"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="route__dot route__dot--terminus" />
                  <span className="route__name">Contact</span>
                  <span className="route__sub">LinkedIn</span>
                </a>
              </li>
            </ol>
          </nav>
        </section>
      )}

      {/* IN-FLIGHT UI */}
      <button
        className={`flight-skip ${play && !end ? "flight-skip--visible" : ""}`}
        onClick={skipToEnd}
      >
        Skip to end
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
            <button onClick={() => setActivePage("blog")}>
              Blog <ArrowUpRight />
            </button>
            <button onClick={() => window.location.reload()}>
              Back to takeoff
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
