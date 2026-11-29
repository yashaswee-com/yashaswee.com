import { baseURL } from "@/lib/config";
import { SUPPORTED_LOCALES, localePath } from "@/lib/i18n/config";
import {
  getCaseStudyProjects,
  projectSlug,
} from "@/lib/portfolio/project-routes";

export default function sitemap() {
  const localePages = SUPPORTED_LOCALES.map((locale) => ({
    url: `${baseURL}${localePath(locale)}`,
    changeFrequency: "weekly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        ...Object.fromEntries(
          SUPPORTED_LOCALES.map((item) => [
            item,
            `${baseURL}${localePath(item)}`,
          ])
        ),
        "x-default": `${baseURL}/`,
      },
    },
  }));
  const pages = ["/projects", "/gallery", "/achievements"].map((path) => ({
    url: `${baseURL}${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const projectPages = getCaseStudyProjects().map((project) => ({
    url: `${baseURL}/projects/${projectSlug(project.title)}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...localePages, ...pages, ...projectPages];
}
