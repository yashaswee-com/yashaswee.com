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
    icon: "react",
    label: "React",
    description:
      "Used extensively in CareerPlus to build a SaaS-based AI Video Interview Platform with React Hook Form, Zod validation, shadCN UI, and Framer Motion for smooth, interactive user experiences.",
    href: "https://react.dev/",
  },
  {
    id: 2,
    featured: true,
    priority: 2,
    icon: "nextjs",
    label: "Next.js",
    description:
      "Implemented in Classing as the backbone for server-side rendering and dynamic content delivery, enabling real-time interactive education features and seamless scalability.",
    href: "https://nextjs.org/",
  },
  {
    id: 3,
    featured: true,
    priority: 3,
    icon: "nodejs",
    label: "Node.js",
    description:
      "Deployed in multiple projects including CareerPlus for secure backend logic with JWT session tokens and cookies, ensuring scalable authentication and API integrations.",
    href: "https://nodejs.org/",
  },
  {
    id: 4,
    featured: true,
    priority: 4,
    icon: "mongodb",
    label: "MongoDB",
    description:
      "Optimized database queries using MongoDB Aggregation Pipeline in CareerPlus, improving response times by 28% for real-time interview analytics and reporting.",
    href: "https://www.mongodb.com/",
  },
  {
    id: 5,
    featured: true,
    priority: 5,
    icon: "docker",
    label: "Docker",
    description:
      "Containerized and deployed Classing for consistent development environments and seamless production rollouts, reducing build times by 12%.",
    href: "https://www.docker.com/",
  },
  {
    id: 6,
    featured: false,
    priority: 6,
    icon: "gsap",
    label: "GSAP",
    description:
      "Integrated in Classing to deliver smooth UI transitions and animations, making interactive lessons engaging and user-friendly.",
    href: "https://gsap.com/",
  },
  {
    id: 7,
    featured: false,
    priority: 7,
    icon: "firebase",
    label: "Firebase",
    description:
      "Leveraged Cloud Functions for Bolchaal’s serverless backend logic, enabling scalable and cost-effective support for speech therapy personalization.",
    href: "https://firebase.google.com/",
  },
  {
    id: 8,
    featured: false,
    priority: 8,
    icon: "postgresql",
    label: "PostgreSQL",
    description:
      "Used with Vercel Postgres in Classing for efficient data storage and real-time backend logic through serverless functions.",
    href: "https://www.postgresql.org/",
  },
  {
    id: 9,
    featured: false,
    priority: 9,
    icon: "aws",
    label: "AWS",
    description:
      "Applied in Final Take for deploying and scaling advertisement optimization pipelines, leveraging cloud infrastructure for cost efficiency and performance.",
    href: "https://aws.amazon.com/",
  },
  {
    id: 10,
    featured: false,
    priority: 10,
    icon: "gcp",
    label: "Google Cloud Platform",
    description:
      "Participated in Google Cloud Agentic AI Day (top 0.2% globally), applying GCP services in AI-driven experiments and real-world problem-solving.",
    href: "https://cloud.google.com/",
  },
  {
    id: 11,
    featured: true,
    priority: 11,
    icon: "python",
    label: "Python",
    description:
      "Extensive experience in Python for backend development, data analysis, and AI/ML implementations across various projects.",
    href: "https://www.python.org/",
  },
  {
    id: 12,
    featured: true,
    priority: 12,
    icon: "java",
    label: "Java",
    description:
      "Proficient in Java for enterprise-level applications, object-oriented programming, and building scalable backend systems.",
    href: "https://www.java.com/",
  },
  {
    id: 13,
    featured: true,
    priority: 13,
    icon: "tanstack",
    label: "TanStack",
    description:
      "Expert in TanStack Query and React Query for efficient data fetching, caching, and state management in modern React applications.",
    href: "https://tanstack.com/",
  },
  {
    id: 14,
    featured: true,
    priority: 14,
    icon: "javascript",
    label: "JavaScript",
    description:
      "Core expertise in JavaScript ES6+, modern syntax, and advanced concepts for building dynamic and interactive web applications.",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: 15,
    featured: true,
    priority: 15,
    icon: "tailwindcss",
    label: "Tailwind CSS",
    description:
      "Proficient in Tailwind CSS for rapid UI development, responsive design, and creating modern, maintainable stylesheets.",
    href: "https://tailwindcss.com/",
  },
  {
    id: 16,
    featured: true,
    priority: 16,
    icon: "typescript",
    label: "TypeScript",
    description:
      "Advanced TypeScript skills for type-safe development, improving code quality and developer experience in large-scale applications.",
    href: "https://www.typescriptlang.org/",
  },
];
