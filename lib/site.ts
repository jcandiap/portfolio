// Edit this file to change links and contact details.
export const site = {
  name: "José Candia",
  fullName: "José Ignacio Candia Pacheco",
  location: "Santiago, Chile",
  upwork: "https://www.upwork.com/freelancers/~019377df8e99af2392",
  linkedin: "https://www.linkedin.com/in/jcandiap",
  github: "https://github.com/jcandiap",
  // Contact form: create a free access key at https://web3forms.com with your email.
  // The key is safe to publish: it only lets people send you messages, it never shows your email.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "16b57b79-efd7-4cc6-8d21-241724ed486e",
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
