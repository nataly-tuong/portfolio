import { useEffect, useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, reef } from "../components/reef";
import { Swimmer } from "../components/Fish";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import { skillCount } from "../data/skills";
import type { View } from "../App";

const preview = ["TypeScript", "React", "Python", "FastAPI", "PostgreSQL", "Docker"];

const laTime = () => {
  try {
    return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });
  } catch {
    return "";
  }
};

function useClock() {
  const [time, setTime] = useState(laTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(laTime()), 30000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function Ribbon() {
  return (
    <>
      <svg className="rib-desk" aria-hidden="true" viewBox="0 0 1000 130" preserveAspectRatio="none">
        <path d="M-20 90 C 200 20, 420 30, 560 70 S 860 120, 1020 40" fill="none" stroke="#B83A1F" strokeWidth="46" transform="translate(0 6)" />
        <path id="rib-desk" d="M-20 90 C 200 20, 420 30, 560 70 S 860 120, 1020 40" fill="none" stroke="#FF5A36" strokeWidth="42" />
        <text fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="15" letterSpacing="2.5" fill="#0A1A20" dy="5" textAnchor="middle">
          <textPath href="#rib-desk" startOffset="50%">
            ASPIRING SOFTWARE ENGINEER  ✺  LOS ANGELES, CA  ✺  CS @ CSULA
          </textPath>
        </text>
      </svg>
      <svg className="rib-mob" aria-hidden="true" viewBox="0 0 390 90">
        <path d="M-10 64 C 90 20, 200 22, 260 44 S 360 70, 400 30" fill="none" stroke="#B83A1F" strokeWidth="34" transform="translate(0 5)" />
        <path id="rib-mob" d="M-10 64 C 90 20, 200 22, 260 44 S 360 70, 400 30" fill="none" stroke="#FF5A36" strokeWidth="31" />
        <text fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="10.5" letterSpacing="1.5" fill="#0A1A20" dy="4" textAnchor="middle">
          <textPath href="#rib-mob" startOffset="50%">
            ASPIRING SOFTWARE ENGINEER ✺ LOS ANGELES ✺ CS @ CSULA
          </textPath>
        </text>
      </svg>
    </>
  );
}

export default function Home({ go }: { go: (view: View) => void }) {
  const time = useClock();

  return (
    <div className="view home">
      <section className="tile water hero" aria-label="Intro">
        <img className="layer top" src={reef("water-back.svg")} alt="" />
        <img className="layer bottom" src={reef("water-mid.svg")} alt="" />
        <h1 className="syne hero-name" tabIndex={-1}>
          NATALY
          <br />
          TUONG
        </h1>
        <img className="layer bottom z3" src={reef("reef-mid.svg")} alt="" />
        <Swimmer src={reef("fish-coral.svg")} width={124} left="18%" duration={34} delay={-6} laneStyle={{ top: "56%", zIndex: 4 }} />
        <Swimmer src={reef("fish-saffron.svg")} width={92} left="62%" duration={27} delay={-19} facingLeft laneStyle={{ top: "66%", zIndex: 4 }} />
        <img className="layer bottom z5" src={reef("reef-front.svg")} alt="" />
        <div className="hand-note hide-sm">
          <p className="hand">hi, I make cool things</p>
          <svg aria-hidden="true" viewBox="0 0 90 70" fill="none" stroke="#FF7A5C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8 C40 4 70 20 74 58" />
            <path d="M62 48 L74 60 L84 44" />
          </svg>
        </div>
        <Ribbon />
      </section>

      <div className="side">
        <section className="tile lift coral-tile">
          <button type="button" className="go" onClick={() => go("projects")} aria-label="Open projects">
            <span className="coral-fish">
              <img src={reef("fish-lilac.svg")} alt="" />
              <img src={reef("fish-striped.svg")} alt="" />
            </span>
            <span className="go-row bottom">
              <span className="big-label">
                View
                <br />
                projects
              </span>
              <span className="disc big ink">
                <ArrowIcon size={22} color="#EDE6D6" />
              </span>
            </span>
          </button>
        </section>
        <div className="duo">
          <section className="tile lift">
            <button type="button" className="go" onClick={() => go("toolkit")} aria-label="Open toolkit">
              <span className="go-row">
                <span className="tile-title">Toolkit</span>
                <span className="disc on">
                  <ArrowIcon size={17} />
                </span>
              </span>
              <span className="pebbles">
                {preview.map((s) => (
                  <span className="pebble" key={s}>
                    {s}
                  </span>
                ))}
                <span className="pebble">+{skillCount - preview.length}</span>
              </span>
            </button>
          </section>
          <section className="tile lift inv-tile">
            <button type="button" className="go-row plain" onClick={() => go("contact")} aria-label="Open contact">
              <span className="tile-title">Contact</span>
              <span className="cta">Say hi</span>
            </button>
            <div className="clock">
              <span className="clock-time">{time}</span>
              <span className="mono">Los Angeles · Pacific</span>
            </div>
            <p className="building">
              currently building <b>tripsatchel</b>, a React Native app
            </p>
            <div className="rounds">
              <a className="round" href={`mailto:${EMAIL}`} aria-label="Email Nataly">
                <MailIcon />
              </a>
              <a className="round" href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="Nataly on GitHub (opens in new tab)">
                <GitHubIcon />
              </a>
              <a className="round" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="Nataly on LinkedIn (opens in new tab)">
                <LinkedInIcon />
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
