// Skills and languages, shown on the page and used for the CV (scripts/build-cv.js).
const same = (name) => ({ en: name, id: name });

export const skills = [
  { name: same("Backend"), items: ["Go", "Gin", "PHP", "Symfony", "Laravel / Lumen", "REST API", "SQL"] },
  { name: same("Frontend"), items: ["Nuxt", "Vue.js", "Angular", "JavaScript", "TypeScript", "Tailwind CSS", "HTML / CSS"] },
  {
    name: same("Database & Tools"),
    items: ["PostgreSQL", "MySQL / MariaDB", "Git", "Postman", { en: "Docker (Learning)", id: "Docker (sedang dipelajari)" }, "Ollama"]
  },
  { name: same("Engineering Concepts"), items: ["MVC", "RBAC", "Repository Pattern", "Clean Architecture", "AI-assisted Development"] },
  {
    name: { en: "Languages", id: "Bahasa" },
    items: [
      { en: "Indonesian (Native)", id: "Indonesia (penutur asli)" },
      { en: "Sundanese (Native)", id: "Sunda (penutur asli)" },
      { en: "English (Professional)", id: "Inggris (kemampuan profesional)" },
      { en: "Japanese (Beginner)", id: "Jepang (pemula)" }
    ]
  }
];
