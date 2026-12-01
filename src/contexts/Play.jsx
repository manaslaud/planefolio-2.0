import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const Context = createContext();

// Dedicated full-screen pages, addressable via the URL hash (#work, #about, #projects, #blog, #docs)
export const PAGES = ["work", "about", "projects", "blog", "docs"];

const pageFromHash = () => {
  const hash = window.location.hash.replace("#", "");
  return PAGES.includes(hash) ? hash : null;
};

export const PlayProvider = ({ children }) => {
  const [play, setPlay] = useState(false);
  const [end, setEnd] = useState(false);
  const [hasScroll, setHasScroll] = useState(false);
  const [activePage, setActivePageState] = useState(pageFromHash);

  const setActivePage = useCallback((page) => {
    const next = PAGES.includes(page) ? page : null;
    setActivePageState(next);
    const url = next
      ? `#${next}`
      : window.location.pathname + window.location.search;
    if (window.location.hash !== (next ? `#${next}` : "")) {
      window.history.pushState(null, "", url);
    }
  }, []);

  // Keep state in sync with back/forward navigation and manual hash edits
  useEffect(() => {
    const sync = () => setActivePageState(pageFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  // Esc closes any open page
  useEffect(() => {
    if (!activePage) return;
    const onKey = (e) => e.key === "Escape" && setActivePage(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePage, setActivePage]);

  return (
    <Context.Provider
      value={{
        play,
        setPlay,
        end,
        setEnd,
        hasScroll,
        setHasScroll,
        activePage,
        setActivePage,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const usePlay = () => {
  const context = useContext(Context);

  if (context === undefined) {
    throw new Error("usePlay must be used within a PlayProvider");
  }

  return context;
};
