import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Header from "./components/Header";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Toolkit from "./sections/Toolkit";
import Contact from "./sections/Contact";

export type View = "home" | "projects" | "toolkit" | "contact";

type Pop = { id: number; x: number; y: number; size: number; dx: number; rise: number; dur: number };

const titles: Record<View, string> = {
  home: "Nataly Tuong",
  projects: "Projects · Nataly Tuong",
  toolkit: "Toolkit · Nataly Tuong",
  contact: "Contact · Nataly Tuong",
};

const blocksMenu = (target: EventTarget) =>
  target instanceof Element && !!target.closest("img, svg") && !target.closest("a, .media");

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

  const [pops, setPops] = useState<Pop[]>([]);
  const popId = useRef(0);
  const firstView = useRef(true);

  useEffect(() => {
    document.title = titles[view];
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    const heading = Array.from(document.querySelectorAll<HTMLElement>("main h1")).find((h) => h.getClientRects().length > 0);
    heading?.focus({ preventScroll: true });
  }, [view]);

  const blowBubbles = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    if (paused || !target.closest(".water") || target.closest("button, a, .frame, .media, .note, .pebble, h1")) return;
    const fresh = Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => ({
      id: ++popId.current,
      x: e.clientX + (Math.random() - 0.5) * 30,
      y: e.clientY + (Math.random() - 0.5) * 16,
      size: 8 + Math.random() * 16,
      dx: (Math.random() - 0.5) * 50,
      rise: 90 + Math.random() * 120,
      dur: 1.1 + Math.random() * 0.8,
    }));
    setPops((p) => [...p, ...fresh]);
    const ids = new Set(fresh.map((f) => f.id));
    window.setTimeout(() => setPops((p) => p.filter((b) => !ids.has(b.id))), 2100);
  };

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
        if (blocksMenu(e.target)) e.preventDefault();
      }}
      onClick={blowBubbles}
    >
      <Header view={view} go={go} paused={paused} toggleMotion={toggleMotion} light={light} toggleTheme={toggleTheme} />
      <main className="stage">
        {view === "home" && <Home go={go} />}
        {view === "projects" && <Projects paused={paused} />}
        {view === "toolkit" && <Toolkit />}
        {view === "contact" && <Contact />}
      </main>
      <div className="pops" aria-hidden="true">
        {pops.map((b) => (
          <span
            key={b.id}
            className="pop-bubble"
            style={{ left: b.x, top: b.y, width: b.size, height: b.size, ["--dx" as string]: `${b.dx}px`, ["--rise" as string]: `${b.rise}px`, ["--dur" as string]: `${b.dur}s` }}
          />
        ))}
      </div>
      <footer className="mono site-footer">
        <span>Made in Los Angeles</span>
        <span>© {new Date().getFullYear()} Nataly Tuong</span>
      </footer>
    </div>
  );
}
