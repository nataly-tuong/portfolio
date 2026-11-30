import { useEffect, useRef, useState } from "react";
import { reef } from "../components/reef";
import { Swimmer, useWiggle } from "../components/Fish";
import { ArrowIcon } from "../components/Icons";
import { projects, type Project } from "../data/projects";

function useAutoScroll(paused: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  const touched = useRef(0);

  useEffect(() => {
    if (paused) return;
    let hold = Date.now() + 1200;
    let back = false;
    const id = window.setInterval(() => {
      const el = ref.current;
      const now = Date.now();
      if (!el || hover.current || now - touched.current < 2500 || now < hold) return;
      const max = el.scrollHeight - el.clientHeight;
      if (max < el.clientHeight * 0.3) return;
      if (back) {
        el.scrollTo({ top: 0, behavior: "smooth" });
        back = false;
        hold = now + 2500;
        return;
      }
      if (el.scrollTop >= max - 1) {
        back = true;
        hold = now + 1800;
        return;
      }
      el.scrollTop += 1;
    }, 40);
    return () => window.clearInterval(id);
  }, [paused]);

  const handlers = {
    onMouseEnter: () => {
      hover.current = true;
    },
    onMouseLeave: () => {
      hover.current = false;
    },
    onWheel: () => {
      touched.current = Date.now();
    },
    onTouchStart: () => {
      touched.current = Date.now();
    },
  };

  return { ref, handlers };
}

function Clip({ project, paused }: { project: Project; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !seen) return;
    if (paused || !visible) v.pause();
    else v.play().catch(() => {});
  }, [paused, visible, seen]);

  return (
    <div className="media clip" style={project.ratio ? { aspectRatio: project.ratio } : undefined}>
      <video ref={ref} src={seen ? project.video : undefined} poster={project.poster} muted loop playsInline preload="none" aria-label={project.alt} />
    </div>
  );
}

function InProgress({ project }: { project: Project }) {
  return (
    <div className="media building-frame" role="img" aria-label={`${project.title} is still being built`}>
      <img src={project.fish} alt="" />
      <p className="hand">still building this one…</p>
    </div>
  );
}

function Preview({ project, paused }: { project: Project; paused: boolean }) {
  if (project.video) return <Clip project={project} paused={paused} />;
  return <InProgress project={project} />;
}

function Caption({ url }: { url: string }) {
  return (
    <figcaption className="mono frame-bar">
      <span className="dot coral" />
      <span className="dot saffron" />
      <span className="dot cyan" />
      <span className="frame-url">{url}</span>
    </figcaption>
  );
}

function Corners() {
  return (
    <>
      <span className="c tl" />
      <span className="c tr" />
      <span className="c bl" />
      <span className="c br" />
    </>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="note-links">
      {project.live && (
        <a className="ulink" href={project.live} target="_blank" rel="noopener noreferrer">
          Visit live site <ArrowIcon />
          <span className="sr-only">(opens in new tab)</span>
        </a>
      )}
      {project.github && (
        <a className="ulink" href={project.github} target="_blank" rel="noopener noreferrer">
          Source on GitHub <ArrowIcon />
          <span className="sr-only">(opens in new tab)</span>
        </a>
      )}
    </div>
  );
}

function Specs({ project }: { project: Project }) {
  return (
    <dl className="specs">
      <div>
        <dt className="mono">Stack</dt>
        <dd className="strong">{project.stack.join(" · ")}</dd>
      </div>
      <div>
        <dt className="mono">Notes</dt>
        <dd>{project.detail}</dd>
      </div>
      {project.note && (
        <div>
          <dt className="mono">Also</dt>
          <dd>{project.note}</dd>
        </div>
      )}
    </dl>
  );
}

function Shot({ project, paused }: { project: Project; paused: boolean }) {
  const { ref, handlers } = useAutoScroll(paused);
  if (!project.image) return <Preview project={project} paused={paused} />;
  return (
    <div className="media shot" ref={ref} tabIndex={0} role="region" aria-label={`${project.title} screenshot, scrollable`} {...handlers} onFocus={handlers.onMouseEnter} onBlur={handlers.onMouseLeave}>
      <img src={project.image} alt={project.alt} />
    </div>
  );
}

function NoteCard({ project }: { project: Project }) {
  const { poke, bodyClass } = useWiggle(700);
  return (
    <article className="note">
      <button type="button" className="nfish-btn" onClick={poke} aria-label="Wiggle the fish">
        <span className={bodyClass}>
          <img className="nfish" src={project.fish} alt="" />
        </span>
      </button>
      <div className="note-head">
        <h2>{project.title}</h2>
        <p className="mono">{project.category}</p>
      </div>
      <p className="note-desc">{project.description}</p>
      <Specs project={project} />
      <Links project={project} />
    </article>
  );
}

function Kelp() {
  return (
    <svg className="kelp" aria-hidden="true" viewBox="0 0 360 44" preserveAspectRatio="none">
      <path className="strand" d="M4 24 C 40 10, 70 36, 108 22 S 172 8, 210 22 S 276 36, 312 22 S 348 14, 356 20" fill="none" stroke="#2F8A5E" strokeWidth="4.5" strokeLinecap="round" />
      <path className="strand b" d="M14 28 C 52 18, 84 38, 122 27 S 186 14, 224 27 S 288 38, 326 26" fill="none" stroke="#3FA06E" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      <g fill="#3FA06E">
        <ellipse cx="58" cy="19" rx="11" ry="4" transform="rotate(-28 58 19)" />
        <ellipse cx="92" cy="30" rx="10" ry="3.6" transform="rotate(24 92 30)" />
        <ellipse cx="150" cy="13" rx="11" ry="4" transform="rotate(-20 150 13)" />
        <ellipse cx="190" cy="24" rx="10" ry="3.6" transform="rotate(30 190 24)" />
        <ellipse cx="252" cy="31" rx="11" ry="4" transform="rotate(18 252 31)" />
        <ellipse cx="296" cy="17" rx="10" ry="3.6" transform="rotate(-26 296 17)" />
      </g>
      <circle cx="120" cy="7" r="2.6" fill="none" stroke="#5CE1E6" strokeOpacity=".55" strokeWidth="1.3" />
      <circle cx="236" cy="9" r="2" fill="none" stroke="#5CE1E6" strokeOpacity=".45" strokeWidth="1.3" />
      <circle cx="330" cy="6" r="2.4" fill="none" stroke="#5CE1E6" strokeOpacity=".5" strokeWidth="1.3" />
    </svg>
  );
}

function MobileStack({ paused }: { paused: boolean }) {
  return (
    <div className="mstack">
      <h1 tabIndex={-1}>Projects</h1>
      {projects.map((p, i) => (
        <div key={p.title}>
          {i > 0 && <Kelp />}
          <section className="mproj" aria-label={p.title}>
            <figure className="frame">
              <Corners />
              <Caption url={p.url} />
              {p.image ? (
                <div className="media shot" tabIndex={0} role="region" aria-label={`${p.title} screenshot, scrollable`}>
                  <img src={p.image} alt={p.alt} loading="lazy" />
                </div>
              ) : (
                <Preview project={p} paused={paused} />
              )}
            </figure>
            <article className="note compact">
              <div className="note-title-row">
                <img src={p.fish} alt="" />
                <div className="note-head">
                  <h2>{p.title}</h2>
                  <p className="mono">{p.category}</p>
                </div>
              </div>
              <p className="note-desc">{p.description}</p>
              <Specs project={p} />
              <Links project={p} />
            </article>
          </section>
        </div>
      ))}
    </div>
  );
}

export default function Projects({ paused }: { paused: boolean }) {
  const [selected, setSelected] = useState(0);
  const current = projects[selected];

  return (
    <div className="view work">
      <section className="tile plistwrap">
        <h1 tabIndex={-1}>Projects</h1>
        <div className="plist" role="group" aria-label="Choose a project">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              aria-pressed={i === selected}
              className={i === selected ? "ptab on" : "ptab"}
              onClick={() => setSelected(i)}
            >
              <img src={p.fish} alt="" />
              <span className="ptab-text">
                <span className="ptab-title">{p.title}</span>
                <span className="pcat">{p.category}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="tile water tank">
        <img className="layer top" src={reef("water-back.svg")} alt="" />
        <img className="layer bottom" src={reef("water-mid.svg")} alt="" />
        <figure className="frame tank-frame">
          <Corners />
          <Caption url={current.url} />
          <Shot key={current.title} project={current} paused={paused} />
        </figure>
        <div className="floor">
          <img className="layer floor-reef" src={reef("reef-front.svg")} alt="" />
          <Swimmer key={current.title} src={current.fish} width={96} left="10%" duration={22} delay={-4} laneStyle={{ top: 14, zIndex: 2 }} />
          <div className="plaque hide-sm">
            <span className="mono">
              {current.title} · {current.category}
            </span>
          </div>
        </div>
      </section>

      <div className="note-col">
        <NoteCard key={current.title} project={current} />
      </div>

      <MobileStack paused={paused} />
    </div>
  );
}
