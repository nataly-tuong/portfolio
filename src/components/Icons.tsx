type IconProps = { size?: number; color?: string };

const base = (size: number) => ({
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  width: size,
  height: size,
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function ArrowIcon({ size = 16, color = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth="2">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function MailIcon({ size = 19, color = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth="1.9">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function CodeIcon({ size = 19 }: IconProps) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8">
      <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
    </svg>
  );
}

export function LinkedInIcon({ size = 19 }: IconProps) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg {...base(19)} stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg {...base(19)} stroke="currentColor" strokeWidth="1.8">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M8 5.5v13l10.5-6.5z" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}
