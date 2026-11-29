import Link from "next/link";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import {
  getCaseStudyProjects,
  projectSlug,
} from "@/lib/portfolio/project-routes";
import { Locale } from "@/lib/enums";

export const metadata = generateSiteMetadata({
  title: "Software Engineering Projects",
  description:
    "Explore full-stack, AI, accessibility, education, design, and developer-tooling projects built by Yashaswee Kesharwani.",
  path: "/projects",
  locale: Locale.English,
});

export default function ProjectsPage() {
  const projects = getCaseStudyProjects();

  return (
    <main className="container py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Case studies
          </p>
          <h1 className="mt-3 text-4xl font-semibold md:text-6xl">
            Software engineering projects
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Production-minded products that combine full-stack engineering,
            applied AI, accessible interfaces, and measurable outcomes.
          </p>
        </header>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <CldImageWrapper
                src={project.thumbnailUrl || project.image}
                alt={project.title}
                width={720}
                height={480}
                preset="large"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-sm text-muted-foreground">
                  {project.year} · {project.status}
                </p>
                <h2 className="mt-2 text-2xl font-semibold">{project.title}</h2>
                <p className="mt-2 font-medium">{project.tagline}</p>
                <p className="mt-3 text-muted-foreground">
                  {project.description}
                </p>
                <Link
                  href={`/projects/${projectSlug(project.title)}`}
                  className="mt-5 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Read the case study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
