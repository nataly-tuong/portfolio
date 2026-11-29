import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

const sayings = ["(◕‿◕)", "(°o°)!", "ヽ(•‿•)ノ", "(^_^)/", "blub (˘ε˘)", "(・ω・)ノ", "><((°>", "(*^▽^*)"];

export function useWiggle(duration = 1900) {
  const [state, setState] = useState<{ n: number; say: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const count = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const poke = () => {
    count.current += 1;
    setState({ n: count.current, say: sayings[Math.floor(Math.random() * sayings.length)] });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState(null), duration);
  };

  const bodyClass = state ? (state.n % 2 ? "fishbody poke" : "fishbody poke2") : "fishbody";
  return { poke, bodyClass, say: state?.say ?? null, n: state?.n ?? 0 };
}

type SwimmerProps = {
  src: string;
  width: number;
  left: string;
  duration: number;
  delay: number;
  facingLeft?: boolean;
  bubble?: "above" | "below" | "right";
  laneStyle: CSSProperties;
  className?: string;
};

export function Swimmer({ src, width, left, duration, delay, facingLeft, bubble = "above", laneStyle, className }: SwimmerProps) {
  const { poke, bodyClass, say, n } = useWiggle();
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState<{ x: number; y: number; flip: boolean }>({ x: 0, y: 0, flip: false });

  useLayoutEffect(() => {
    const el = bubbleRef.current;
    if (!el) return setFit({ x: 0, y: 0, flip: false });
    let box: Element | null = el.parentElement;
    while (box && box !== document.body && getComputedStyle(box).overflow === "visible") box = box.parentElement;
    const area = (box ?? document.body).getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const pad = 14;
    const fish = el.parentElement!.getBoundingClientRect();
    if (bubble === "right" && fish.right + 12 + r.width > area.right - pad) return setFit({ x: 0, y: 0, flip: true });
    let x = 0;
    if (r.right > area.right - pad) x = area.right - pad - r.right;
    if (r.left + x < area.left + pad) x = area.left + pad - r.left;
    const y = r.top < area.top + pad ? area.top + pad - r.top : 0;
    setFit({ x, y, flip: false });
  }, [n, bubble]);

  const side = bubble === "right" && fit.flip ? "left" : bubble;
  return (
    <div className={`lane ${className ?? ""}`} style={laneStyle}>
      <button
        type="button"
        className={facingLeft ? "swimmer l" : "swimmer"}
        style={{ left, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        onClick={poke}
        aria-label="Say hi to the fish"
      >
        <span className={bodyClass}>
          <img src={src} alt="" style={{ width }} />
        </span>
        {say && (
          <span ref={bubbleRef} className={`bubble ${side}`} style={{ translate: `${fit.x}px ${fit.y}px` }} aria-hidden="true">
            {say}
          </span>
        )}
      </button>
    </div>
  );
}
