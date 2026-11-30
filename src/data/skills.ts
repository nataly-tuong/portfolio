const asset = (name: string) => `${import.meta.env.BASE_URL}assets/reef/${name}`;

export const skillSections = [
  { title: "Languages", color: "#1B4A4F", wave: asset("stratum-1.svg"), items: ["TypeScript", "JavaScript", "Python", "Java", "HTML & CSS"] },
  { title: "Frontend", color: "#173F47", wave: asset("stratum-2.svg"), items: ["React", "Tailwind CSS", "Vite", "GSAP", "Bootstrap"] },
  { title: "Backend", color: "#12333D", wave: asset("stratum-3.svg"), items: ["Node.js", "Express", "FastAPI", "Spring Boot", "Django"] },
  { title: "Data & storage", color: "#0E2832", wave: asset("stratum-4.svg"), items: ["PostgreSQL", "Prisma", "MySQL", "MongoDB", "Cloudinary"] },
  { title: "Tools", color: "#0A1D26", wave: asset("stratum-5.svg"), items: ["Git & GitHub", "Linux", "Docker", "Postman", "Jira", "Maven", "VS Code", "IntelliJ IDEA", "Claude", "Codex"] },
];

export const skillCount = skillSections.reduce((n, s) => n + s.items.length, 0);
