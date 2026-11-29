import { useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, reef } from "../components/reef";
import { Swimmer } from "../components/Fish";
import { ArrowIcon, MailIcon } from "../components/Icons";

export default function Contact() {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <div className="view tile water contact">
      <img className="layer" src={reef("contact-water.svg")} alt="" />
      <Swimmer src={reef("fish-striped.svg")} width={100} left="70%" duration={32} delay={-8} facingLeft bubble="right" laneStyle={{ top: "4%", zIndex: 1 }} />
      <Swimmer src={reef("fish-coral.svg")} width={100} left="12%" duration={36} delay={-20} laneStyle={{ bottom: "13%", zIndex: 1 }} />
      <div className="frame contact-frame">
        <h1 className="sr-only" tabIndex={-1}>Contact</h1>
        <span className="c tl" />
        <span className="c tr" />
        <span className="c bl" />
        <span className="c br" />
        <svg className="bob bottle" role="img" aria-label="A paper message in a bottle" viewBox="0 0 320 150">
          <g transform="rotate(-8 160 75)">
            <path
              d="M40 40 h170 c30 0 44 14 56 24 h22 v22 h-22 c-12 10 -26 24 -56 24 h-170 c-14 0 -24 -10 -24 -24 v-22 c0 -14 10 -24 24 -24 Z"
              fill="#5CE1E6"
              fillOpacity=".22"
              stroke="#CFE8E6"
              strokeWidth="2"
            />
            <rect x="288" y="62" width="22" height="26" rx="4" fill="#B08A4A" />
            <path d="M60 58 h130 l8 10 -8 10 h-130 l-8 -10 Z" fill="#EDE6D6" />
          </g>
        </svg>
        <p className="hand contact-line">something in mind?</p>
        <div className="contact-actions">
          <a className="pill big" href={`mailto:${EMAIL}`}>
            Send a message
            <span className="disc paper">
              <MailIcon size={18} color="#0A1A20" />
            </span>
          </a>
          <button type="button" className="ghost" onClick={() => setShowEmail((v) => !v)} aria-expanded={showEmail}>
            {showEmail ? "Hide email" : "Show email"}
          </button>
        </div>
        {showEmail && <p className="mono contact-email">{EMAIL}</p>}
        <div className="contact-links">
          <a className="ulink" href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowIcon />
            <span className="sr-only">(opens in new tab)</span>
          </a>
          <a className="ulink" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowIcon />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
