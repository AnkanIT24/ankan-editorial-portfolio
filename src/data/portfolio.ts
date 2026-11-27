export const profile = {
  name: "Ankan Chakraborty",
  role: "AI-Enabled Software Engineer",
  location: "Bengaluru, India",
  email: "ankanchakraborty.work@gmail.com",
  phone: "+91 91233 04947",
  github: "https://github.com/AnkanIT24",
  resume: "/files/Ankan-Chakraborty-Resume.pdf",
  summary:
    "I build full-stack products with Java, Spring Boot and React, and bring AI into applications through practical LLM integrations. I care about clean engineering, useful experiences and the details that make software feel considered.",
};

export const projects = [
  {
    number: "01",
    name: "AI-Powered Budget Management System",
    category: "FULL-STACK · GENERATIVE AI",
    description:
      "A finance application with JWT authentication, user-scoped data, transaction and budget management, plus Spring AI-powered financial assistance and personalized goal analysis.",
    stack: ["Java 17", "Spring Boot", "Spring AI", "React", "MySQL", "JWT", "Docker"],
    link: "https://github.com/AnkanIT24/ai-budget-management-system",
    featured: true,
    accent: "red",
  },
  {
    number: "02",
    name: "Employee Management System",
    category: "FULL-STACK · SAAS",
    description:
      "A role-aware management application built around a layered Spring Boot backend and React interface, with authentication, employee and department workflows.",
    stack: ["Java", "Spring Boot", "Spring Security", "React", "MySQL"],
    link: "",
    featured: true,
    accent: "white",
  },
  {
    number: "03",
    name: "Lead Management System",
    category: "PROFESSIONAL EXPERIENCE",
    description:
      "A role-based lead management product with protected routes, granular UI access across 5+ user roles and REST API integration.",
    stack: ["React", "REST APIs", "Java", "Spring Boot", "MySQL"],
    link: "",
    featured: false,
    accent: "burgundy",
  },
];

export const skills = [
  { group: "BACKEND", items: ["Java 17", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs"] },
  { group: "FRONTEND", items: ["React.js", "React Native", "JavaScript", "TypeScript", "HTML & CSS"] },
  { group: "AI ENGINEERING", items: ["Spring AI", "LLM Integration", "Generative AI", "Prompt Engineering", "AI-powered applications"] },
  { group: "DATABASE & TOOLS", items: ["MySQL", "SQL", "Docker", "Git", "GitHub", "Postman", "Maven"] },
];

export const experience = [
  {
    period: "AUG 2025 — AUG 2026",
    role: "Full-Stack Developer",
    company: "Winquest Online",
    details: [
      "Independently developed and maintained the React.js frontend for a role-based Lead Management System.",
      "Implemented protected routing and granular UI access control across 5+ user roles.",
      "Built 10+ reusable React components and contributed to Java, Spring Boot and MySQL backend debugging.",
      "Used AI assistants for code generation, debugging, refactoring and technical problem-solving.",
    ],
  },
];
