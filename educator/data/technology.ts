export interface TechnologyItem {
  id: number;
  featured: boolean;
  priority: number;
  icon: string;
  label: string;
  description: string;
  href: string;
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 1,
    featured: true,
    priority: 1,
    icon: "nextjs",
    label: "Next.js",
    description:
      "Implemented in Classing as the backbone for server-side rendering and dynamic content delivery, enabling real-time interactive education features and seamless scalability.",
    href: "https://nextjs.org/",
  },
  {
    id: 2,
    featured: true,
    priority: 2,
    icon: "react",
    label: "React",
    description:
      "Used extensively in CareerPlus to build a SaaS-based AI Video Interview Platform with React Hook Form, Zod validation, shadCN UI, and Framer Motion for smooth, interactive user experiences.",
    href: "https://react.dev/",
  },
  {
    id: 3,
    featured: true,
    priority: 3,
    icon: "langgraph",
    label: "LangGraph",
    description:
      "Expert in LangGraph for building stateful applications with large language models, creating sophisticated AI workflows and agent systems.",
    href: "https://langchain-ai.github.io/langgraph/",
  },
  {
    id: 4,
    featured: true,
    priority: 4,
    icon: "langchain",
    label: "LangChain",
    description:
      "Proficient in LangChain framework for developing applications powered by language models, enabling advanced AI integrations and workflows.",
    href: "https://www.langchain.com/",
  },
  {
    id: 5,
    featured: true,
    priority: 5,
    icon: "gcp",
    label: "Google Cloud Platform",
    description:
      "Advanced experience with Google Cloud Platform services, including AI/ML tools, cloud infrastructure, and serverless computing solutions.",
    href: "https://cloud.google.com/",
  },
  {
    id: 6,
    featured: true,
    priority: 6,
    icon: "redis",
    label: "Redis",
    description:
      "Expert in Redis for in-memory data structure storage, caching, and real-time data processing in high-performance applications.",
    href: "https://redis.io/",
  },
  {
    id: 7,
    featured: true,
    priority: 7,
    icon: "nodejs",
    label: "Node.js",
    description:
      "Deployed in multiple projects including CareerPlus for secure backend logic with JWT session tokens and cookies, ensuring scalable authentication and API integrations.",
    href: "https://nodejs.org/",
  },
  {
    id: 8,
    featured: true,
    priority: 8,
    icon: "python",
    label: "Python",
    description:
      "Extensive experience in Python for backend development, data analysis, and AI/ML implementations across various projects.",
    href: "https://www.python.org/",
  },
  {
    id: 9,
    featured: true,
    priority: 9,
    icon: "java",
    label: "Java",
    description:
      "Proficient in Java for enterprise-level applications, object-oriented programming, and building scalable backend systems.",
    href: "https://www.java.com/",
  },
  {
    id: 10,
    featured: true,
    priority: 10,
    icon: "tanstack",
    label: "TanStack",
    description:
      "Expert in TanStack Query and React Query for efficient data fetching, caching, and state management in modern React applications.",
    href: "https://tanstack.com/",
  },
  {
    id: 11,
    featured: true,
    priority: 11,
    icon: "postgresql",
    label: "PostgreSQL",
    description:
      "Used with Vercel Postgres in Classing for efficient data storage and real-time backend logic through serverless functions.",
    href: "https://www.postgresql.org/",
  },
  {
    id: 12,
    featured: true,
    priority: 12,
    icon: "javascript",
    label: "JavaScript",
    description:
      "Core expertise in JavaScript ES6+, modern syntax, and advanced concepts for building dynamic and interactive web applications.",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: 13,
    featured: true,
    priority: 13,
    icon: "tailwindcss",
    label: "Tailwind CSS",
    description:
      "Proficient in Tailwind CSS for rapid UI development, responsive design, and creating modern, maintainable stylesheets.",
    href: "https://tailwindcss.com/",
  },
  {
    id: 14,
    featured: true,
    priority: 14,
    icon: "typescript",
    label: "TypeScript",
    description:
      "Advanced TypeScript skills for type-safe development, improving code quality and developer experience in large-scale applications.",
    href: "https://www.typescriptlang.org/",
  },
];
