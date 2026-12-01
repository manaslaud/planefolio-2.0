import { usePlay } from "../contexts/Play";

const HASH_PAGES = [
  { hash: "#work", page: "work" },
  { hash: "#about", page: "about" },
  { hash: "#projects", page: "projects" },
  { hash: "#blog", page: "blog" },
  { hash: "#docs", page: "docs" },
];

const TOC = [
  { id: "docs-use", label: "Use it" },
  { id: "docs-stack", label: "Stack" },
  { id: "docs-flight", label: "Flight" },
  { id: "docs-pages", label: "Pages" },
  { id: "docs-source", label: "Source" },
];

export const scrollToSection = (id) => {
  const target = document.getElementById(id);
  const scroller = target?.closest(".page__scroll");
  if (!target || !scroller) return;
  // Measure against the scroller, not offsetParent (cards can be positioned)
  const top =
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top +
    scroller.scrollTop;
  scroller.scrollTo({
    top: top - 24,
    behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
};

const STACK = [
  "React 18",
  "Vite 4",
  "Three.js",
  "React Three Fiber",
  "Drei",
  "GSAP",
  "Lamina",
];

const FLIGHT_STEPS = [
  {
    title: "A Catmull–Rom path",
    body: "The plane follows a spline built from control points in Experience.jsx. Scroll length is mapped onto that curve, not a free camera.",
  },
  {
    title: "The plane chases scroll",
    body: "Raw scroll is smoothed. The airplane banks into turns, slows near in-world text, and the journey ends when it reaches the last stretch of the path.",
  },
  {
    title: "Stops in the sky",
    body: "Billboard images and 3D titles sit along the curve — About, GraVITas, MessIT, Shared Space, TypeScript Blockchain — and the sky color shifts as you fly.",
  },
];

export const Docs = () => {
  const { setPlay, setActivePage } = usePlay();

  const startFlight = () => {
    setActivePage(null);
    setPlay(true);
  };

  return (
    <>
      <div className="page__intro">
        <span className="page__eyebrow">Docs / How it works</span>
        <h2 className="page__heading">
          A flight through the <em>portfolio</em>.
        </h2>
        <p className="page__tagline">
          Planefolio is a scroll-driven 3D experience. This page is the short
          version of how to use it and how it is built.
        </p>
      </div>

      <nav className="docs__toc" aria-label="On this page">
        {TOC.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section className="docs__section glass-card" id="docs-use">
        <span className="project-card__meta-label">How to use it</span>
        <h3 className="docs__title">Start, scroll, skip, or open a page.</h3>
        <ul className="docs__list">
          <li>
            <strong>Start the journey</strong> on the intro screen. That takes
            off and unlocks scroll.
          </li>
          <li>
            <strong>Scroll to fly</strong> along the path. The bar on the right
            tracks the plane, not the raw scrollbar.
          </li>
          <li>
            <strong>Skip to end</strong> from the intro or mid-flight if you
            just want the landing card.
          </li>
          <li>
            <strong>Escape</strong> closes any open page. Hash URLs work too:
          </li>
        </ul>
        <div className="docs__chips">
          {HASH_PAGES.map((item) => (
            <button
              key={item.hash}
              className="docs__chip"
              onClick={() => setActivePage(item.page)}
            >
              {item.hash}
            </button>
          ))}
        </div>
      </section>

      <h3 className="page__subheading" id="docs-stack">
        Stack
      </h3>
      <section className="docs__section glass-card">
        <p className="docs__lead">
          A Vite + React app with a React Three Fiber canvas, HTML overlays on
          top, and GSAP for takeoff, landing, and the sky.
        </p>
        <div className="docs__chips">
          {STACK.map((item) => (
            <span className="docs__chip docs__chip--static" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <h3 className="page__subheading" id="docs-flight">
        The flight
      </h3>
      <div className="docs__grid">
        {FLIGHT_STEPS.map((step) => (
          <article className="docs__card glass-card" key={step.title}>
            <h4 className="docs__card-title">{step.title}</h4>
            <p className="docs__card-body">{step.body}</p>
          </article>
        ))}
      </div>

      <h3 className="page__subheading" id="docs-pages">
        Pages and overlays
      </h3>
      <section className="docs__section glass-card">
        <p className="docs__lead">
          Three layers share one Play context: the 3D canvas, the intro / HUD /
          outro overlay, and this full-screen page shell.
        </p>
        <ul className="docs__list">
          <li>
            <strong>Overlay</strong> — loader, start screen, in-flight skip and
            hint, end card.
          </li>
          <li>
            <strong>Page shell</strong> — Work, About, Projects, and Docs. Same
            header, hash routing, fade in and out.
          </li>
          <li>
            <strong>Play context</strong> — whether you have taken off, reached
            the end, scrolled, and which page is open.
          </li>
        </ul>
      </section>

      <section className="docs__section glass-card" id="docs-source">
        <span className="project-card__meta-label">For developers</span>
        <h3 className="docs__title">Setup lives in the repo.</h3>
        <p className="docs__lead">
          Local install, architecture, and how to change copy or the flight path
          are in the README and the <code>docs/</code> folder on GitHub.
        </p>
        <a
          className="project-card__cta about__cta"
          href="https://github.com/manaslaud/planefolio-2.0"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="project-card__cta-main">Open the source ↗</span>
          <span className="project-card__cta-sub">
            github.com/manaslaud/planefolio-2.0
          </span>
        </a>
      </section>

      <div className="page__cta-row">
        <button className="explore" onClick={startFlight}>
          Take the flight ✈
        </button>
        <button
          className="page__ghost-btn"
          onClick={() => setActivePage("projects")}
        >
          All projects →
        </button>
      </div>
    </>
  );
};
