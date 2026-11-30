const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export type Project = {
  title: string;
  category: string;
  fish: string;
  image: string | null;
  video?: string;
  poster?: string;
  alt: string;
  url: string;
  description: string;
  stack: string[];
  detail: string;
  note: string;
  github: string | null;
  live: string | null;
  building?: boolean;
};

export const projects: Project[] = [
  {
    title: "Mothball",
    category: "Full stack / Collaboration",
    fish: asset("reef/fish-coral.svg"),
    image: null,
    video: asset("mothball-demo.webm"),
    poster: asset("mothball-demo.webp"),
    alt: "Demo video of Mothball, a shared closet app with inventory statuses and collaboration features",
    url: "mothball-closet.vercel.app",
    description:
      "One closet for multiple people. A shared inventory that keeps everyone in sync on what’s listed, what’s waiting, and what happens next.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Express", "PostgreSQL", "Prisma"],
    detail:
      "A Vite frontend and Express API, with PostgreSQL and Prisma for data, Cloudinary for images, JWT authentication with Google OAuth, and Docker for local development.",
    note: "Also built with · Vite, Cloudinary, JWT, Google OAuth, Docker",
    github: "https://github.com/nataly-tuong/mothball",
    live: "https://mothball-closet.vercel.app/",
  },
  {
    title: "KokoSpeak",
    category: "Local AI / Audio",
    fish: asset("reef/fish-lilac.svg"),
    image: null,
    video: asset("kokospeak-demo.webm"),
    poster: asset("kokospeak-demo.webp"),
    alt: "Demo video of the KokoSpeak studio with script editor, voice blending controls, and audio export",
    url: "localhost · kokospeak",
    description:
      "A space for every voice. Write scripts, blend voices, shape their delivery, and export audio and subtitles. All on your own computer!",
    stack: ["React", "Python", "Kokoro", "TypeScript", "FastAPI"],
    detail:
      "A React interface backed by Python and the open-source Kokoro model. Revamped from the original application through architecture, installation, and deployment with Codex Sol.",
    note: "Development workflow · Codex Sol",
    github: "https://github.com/nataly-tuong/kokospeak",
    live: null,
  },
  {
    title: "Stemcraft",
    category: "Web / Generative AI",
    fish: asset("reef/fish-striped.svg"),
    image: null,
    video: asset("stemcraft-demo.webm"),
    poster: asset("stemcraft-demo.webp"),
    alt: "Demo video of the Stemcraft bouquet planner building an arrangement from a flower list",
    url: "stemcraft-psi.vercel.app",
    description:
      "Start with the flowers you have. Get a full bouquet arrangement with a considered palette, balanced proportions, and the meaning behind every stem.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Groq", "Vercel"],
    detail:
      "Add flowers to your list and request an arrangement. An AI model turns your selection into a complete arrangement suggestion, including palette, proportion, and flower meanings.",
    note: "Development workflow · Claude API",
    github: "https://github.com/nataly-tuong/stemcraft",
    live: "https://stemcraft-psi.vercel.app/",
  },
  {
    title: "Wurldwurld",
    category: "Agentic / AI OS",
    fish: asset("reef/fish-saffron.svg"),
    image: null,
    video: asset("wurldwurld-demo.webm"),
    poster: asset("wurldwurld-demo.webp"),
    alt: "Demo video of Wurldwurld, a pixel-art agentic operating system with an RPG world and AI agents",
    url: "local · agentic os",
    description:
      "I wanted to play with the idea of an agentic OS. But, dashboards felt boring. So I built a living RPG world where the agents actually do things on my computer.",
    stack: ["Claude Code", "Codex", "Groq", "Gemini", "OpenRouter", "Ollama", "MCP", "Agentic"],
    detail:
      "An agentic platform imagined as a living RPG world, where a faculty of agents and their subagents work across tasks on a computer.",
    note: "Agentic OS experiment",
    github: null,
    live: null,
  },
  {
    title: "Tripsatchel",
    category: "Mobile / In progress",
    fish: asset("reef/fish-sketch.svg"),
    image: null,
    alt: "Tripsatchel is still being built",
    url: "react native · in progress",
    description: "A mobile trip planner for saving places, organizing trips, and keeping travel plans in one spot.",
    stack: ["React Native", "Expo", "TypeScript", "NativeWind", "Zustand", "Clerk", "Drizzle ORM", "Neon"],
    detail:
      "A React Native app built with Expo and NativeWind, using Zustand for state, Clerk for sign-in, and Drizzle ORM on a Neon Postgres database.",
    note: "Currently building · check back soon",
    github: "https://github.com/nataly-tuong/tripsatchel",
    live: null,
    building: true,
  },
  {
    title: "This Portfolio",
    category: "Web / Interaction",
    fish: asset("reef/fish-teal.svg"),
    image: null,
    video: asset("portfolio-launch.webm"),
    poster: asset("portfolio-launch.webp"),
    alt: "Walkthrough video of this portfolio’s reef, projects, toolkit, and contact views",
    url: "natalytuong.is-a.dev",
    description: "Portfolio site",
    stack: ["React", "TypeScript", "Vite"],
    detail: "This portfolio. Cool like a gallery. Has projects.",
    note: "You’re here",
    github: "https://github.com/nataly-tuong/portfolio",
    live: "https://natalytuong.is-a.dev/",
  },
];
