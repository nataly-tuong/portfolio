import { useEffect, useRef, useState, type CSSProperties } from "react";

const sayings = ["(◕‿◕)", "(°o°)!", "ヽ(•‿•)ノ", "(｡•̀ᴗ-)✧", "blub (˘ε˘)", "(・ω・)ノ", "><((°>", "(⁄ ⁄•⁄ω⁄•⁄ ⁄)"];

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
  return { poke, bodyClass, say: state?.say ?? null };
}

type SwimmerProps = {
  src: string;
  width: number;
  left: string;
  duration: number;
  delay: number;
  facingLeft?: boolean;
  bubbleBelow?: boolean;
  laneStyle: CSSProperties;
  swimmerStyle?: CSSProperties;
  className?: string;
};

export function Swimmer({ src, width, left, duration, delay, facingLeft, bubbleBelow, laneStyle, swimmerStyle, className }: SwimmerProps) {
  const { poke, bodyClass, say } = useWiggle();
  return (
    <div className={`lane ${className ?? ""}`} style={laneStyle}>
      <button
        type="button"
        className={facingLeft ? "swimmer l" : "swimmer"}
        style={{ left, animationDuration: `${duration}s`, animationDelay: `${delay}s`, ...swimmerStyle }}
        onClick={poke}
        aria-label="Say hi to the fish"
      >
        <span className={bodyClass}>
          <img src={src} alt="" style={{ width }} />
        </span>
        {say && (
          <span className={bubbleBelow ? "bubble below" : "bubble"} aria-hidden="true">
            {say}
          </span>
        )}
      </button>
    </div>
  );
}
