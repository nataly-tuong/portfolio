import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Toolkit from "./sections/Toolkit";
import Contact from "./sections/Contact";

export type View = "home" | "projects" | "toolkit" | "contact";

const views: View[] = ["home", "projects", "toolkit", "contact"];

const readHash = (): View => {
  const id = window.location.hash.replace("#", "").toLowerCase();
  return views.includes(id as View) ? (id as View) : "home";
};

const readStored = (key: string) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const store = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return;
  }
};

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function App() {
  const [view, setView] = useState<View>(readHash);
  const [light, setLight] = useState(() => readStored("theme") === "light");
  const [paused, setPaused] = useState(() => {
    const saved = readStored("motion");
    return saved ? saved === "paused" : prefersReducedMotion();
  });

  useEffect(() => {
    const onHash = () => setView(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = light ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#E9E2D2" : "#071419");
  }, [light]);

  const go = useCallback((next: View) => {
    setView(next);
    const url = next === "home" ? window.location.pathname + window.location.search : `#${next}`;
    window.history.pushState(null, "", url);
    window.scrollTo({ top: 0 });
  }, []);

  const toggleTheme = () => {
    setLight((v) => {
      store("theme", v ? "dark" : "light");
      return !v;
    });
  };

  const toggleMotion = () => {
    setPaused((v) => {
      store("motion", v ? "playing" : "paused");
      return !v;
    });
  };

  return (
    <div
      className={`v4 v4root${light ? " light" : ""}${paused ? " paused" : ""}`}
      onDragStart={(e) => {
        if (e.target instanceof Element && e.target.closest("img, svg")) e.preventDefault();
      }}
      onContextMenu={(e) => {
        if (e.target instanceof Element && e.target.closest("img, svg")) e.preventDefault();
      }}
    >
      <Header view={view} go={go} paused={paused} toggleMotion={toggleMotion} light={light} toggleTheme={toggleTheme} />
      <main className="stage">
        {view === "home" && <Home go={go} />}
        {view === "projects" && <Projects paused={paused} />}
        {view === "toolkit" && <Toolkit />}
        {view === "contact" && <Contact />}
      </main>
      <footer className="mono site-footer">
        <span>nataly tuong</span>
        <span>© {new Date().getFullYear()} Nataly Tuong</span>
      </footer>
    </div>
  );
}
