import { useEffect, useRef } from "react";
import { GITHUB_URL, LINKEDIN_URL } from "../constants";
import { PAGES, usePlay } from "../contexts/Play";
import { About } from "./About";
import { Blog } from "./Blog";
import { Docs } from "./Docs";
import { Projects } from "./Projects";
import { Work } from "./Work";

const LABELS = {
  work: "Work",
  about: "About",
  projects: "Projects",
  blog: "Blog",
  docs: "Docs",
};
const CONTENT = {
  work: Work,
  about: About,
  projects: Projects,
  blog: Blog,
  docs: Docs,
};

// Shared full-screen shell for the dedicated Work / About / Projects / Docs pages.
export const Page = () => {
  const { activePage, setActivePage } = usePlay();
  const scrollRef = useRef();
  // Keep rendering the last page while the shell fades out
  const lastPage = useRef(activePage);
  if (activePage) lastPage.current = activePage;
  const current = activePage || lastPage.current;
  const Content = current ? CONTENT[current] : null;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [activePage]);

  return (
    <div
      className={`page ${activePage ? "page--visible" : ""}`}
      aria-hidden={!activePage}
    >
      <header className="page__header">
        <button
          className="page__brand"
          onClick={() => setActivePage(null)}
          aria-label="Back to home"
        >
          <span className="intro__brand-mark">M</span>
          <span className="page__header-name">MANAS LAUD</span>
        </button>

        <nav className="page__tabs">
          {PAGES.map((page) => (
            <button
              key={page}
              className={`page__tab ${
                current === page ? "page__tab--active" : ""
              }`}
              onClick={() => setActivePage(page)}
            >
              {LABELS[page]}
            </button>
          ))}
        </nav>

        <button
          className="page__close"
          onClick={() => setActivePage(null)}
          aria-label="Close"
        >
          ✕
        </button>
      </header>

      <div className="page__scroll" ref={scrollRef}>
        {Content && (
          <div className="page__content" key={current}>
            <Content />
          </div>
        )}

        <footer className="page__footer">
          <p>
            Let's connect — GitHub:&nbsp;
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              @manaslaud
            </a>
            &nbsp;· LinkedIn:&nbsp;
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              @manaslaud
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};
