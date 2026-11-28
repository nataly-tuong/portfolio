import { EMAIL } from "./reef";
import { MailIcon, MoonIcon, PauseIcon, PlayIcon, SunIcon } from "./Icons";
import type { View } from "../App";

const tabs: { id: View; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

type HeaderProps = {
  view: View;
  go: (view: View) => void;
  paused: boolean;
  toggleMotion: () => void;
  light: boolean;
  toggleTheme: () => void;
};

export default function Header({ view, go, paused, toggleMotion, light, toggleTheme }: HeaderProps) {
  const index = Math.max(0, tabs.findIndex((t) => t.id === view));
  const motionLabel = paused ? "Play motion" : "Pause motion";
  const themeLabel = light ? "Switch to dark mode" : "Switch to light mode";

  return (
    <header className="site-header">
      <button type="button" className="syne brand" onClick={() => go("home")} aria-label="Nataly Tuong home">
        nataly tuong
      </button>
      <nav className="seg" aria-label="Sections">
        <span className="thumb" aria-hidden="true" style={{ transform: `translateX(calc(${index} * (100% + 4px)))` }} />
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={t.id === view ? "on" : ""}
            aria-current={t.id === view ? "page" : undefined}
            onClick={() => go(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button type="button" className="icon-btn motion" onClick={toggleMotion} aria-label={motionLabel} title={motionLabel}>
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
        <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
          {light ? <MoonIcon /> : <SunIcon />}
        </button>
        <a className="pill talk" href={`mailto:${EMAIL}`}>
          Let’s talk
          <span className="disc paper">
            <MailIcon size={17} color="#0A1A20" />
          </span>
        </a>
      </div>
    </header>
  );
}
