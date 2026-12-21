// Edit this file to change links and contact details.
export const site = {
  name: "José Candia",
  fullName: "José Ignacio Candia Pacheco",
  location: "Santiago, Chile",
  upwork: "https://www.upwork.com/freelancers/~019377df8e99af2392",
  linkedin: "https://www.linkedin.com/in/jcandiap",
  github: "https://github.com/jcandiap",
  // Add your email to show an "Email me" button, e.g. "name@example.com".
  email: "",
  // Put a professional photo at public/profile.jpg and set this to "/profile.jpg".
  photo: "",
};

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const skills = {
  Frontend: ["Next.js", "React", "Redux", "Angular", "Vue.js", "TypeScript", "Tailwind CSS"],
  Backend: ["NestJS", "Node.js", "Express", "Java (Jakarta EE)", "Spring Boot", "Python", "Prisma"],
  Data: ["PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Pentaho", "Apache Airflow"],
  DevOps: ["Linux", "NGINX", "Jenkins", "Docker", "AWS", "Git / GitLab"],
};
