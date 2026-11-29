export const brand = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Yashaswee Kesharwani",
  title:
    process.env.NEXT_PUBLIC_SITE_TITLE ||
    "Yashaswee Kesharwani | Full-Stack & AI Software Engineer",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Full-stack and AI software engineer in Phagwara, India. Explore production projects, technical achievements, research, and ways to collaborate with Yashaswee.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "career.yashaswee@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+916387408210",
  github:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/sde-yashaswee",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "sde-yashaswee",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/yashaswee/",
  medium: process.env.NEXT_PUBLIC_MEDIUM_URL || "https://medium.com/@yashaswee",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "@yashaswee",
  resumePath:
    process.env.NEXT_PUBLIC_RESUME_PATH || "/Yashaswee_Kesharwani_CV.pdf",
} as const;

export const baseURL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://yashaswee.com";
