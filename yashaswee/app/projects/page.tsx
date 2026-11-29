import type { Metadata } from "next";
import Link from "next/link";

import { ArrowUpRight, Code, Star, Zap } from "@/components/icons";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { Locale } from "@/lib/enums";
import { getProjectsForRoutes } from "@/lib/portfolio/project-content";
import { projectSlug } from "@/lib/portfolio/project-routes";

export const metadata: Metadata = generateSiteMetadata({
  title: "Software Engineering Projects",
  description:
    "Explore full-stack, AI, accessibility, education, design, and developer-tooling projects built by Yashaswee Kesharwani.",
  path: "/projects",
  locale: Locale.English,
});

export default async function ProjectsPage() {
  const projects = await getProjectsForRoutes();
  const publicProjects = projects.filter((project) => project.public);
  const technologies = [
    "Full-stack engineering",
    "Applied AI",
    "Accessible interfaces",
    "Product design",
  ];

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Software Engineering Projects",
    description: "Production-minded software projects by Yashaswee Kesharwani.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: publicProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://yashaswee.com"}/projects/${projectSlug(project.title)}`,
      })),
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema)
            .replaceAll("<", "\\u003c")
            .replaceAll(">", "\\u003e"),
        }}
      />

      <div className="mx-auto min-h-screen max-w-[1440px] border-x border-border/70">
        <div className="border-b border-border/70">
          <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:py-28 lg:px-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Projects</span>
            </nav>

            <div className="flex max-w-4xl flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium shadow-xs">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                Building useful products
              </span>
              <span className="hidden h-px w-16 bg-border sm:block" />
              <span className="text-sm text-muted-foreground">
                {publicProjects.length} selected case studies
              </span>
            </div>

            <h1 className="mt-8 max-w-4xl text-balance text-5xl font-semibold tracking-[-0.045em] sm:text-6xl md:text-7xl">
              Projects shaped around
              <span className="text-primary"> real outcomes.</span>
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Explore production-minded products that combine thoughtful
              engineering, applied AI, accessible interfaces, and measurable
              impact.
            </p>

            <ul className="mt-9 flex flex-wrap gap-2" aria-label="Focus areas">
              {technologies.map((technology, index) => {
                const Icon = [Code, Star, Zap, ArrowUpRight][index];
                return (
                  <li
                    key={technology}
                    className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3.5 py-2 text-sm text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-background hover:text-foreground hover:shadow-sm"
                  >
                    <Icon className="size-4 text-primary transition-transform group-hover:rotate-6" />
                    {technology}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <section
          className="mx-auto max-w-6xl px-6 py-14 sm:px-10 md:py-20 lg:px-16"
          aria-labelledby="project-list-heading"
        >
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Selected work
              </p>
              <h2
                id="project-list-heading"
                className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl"
              >
                Product stories, not just screenshots
              </h2>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">
              {String(publicProjects.length).padStart(2, "0")} projects
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {publicProjects.map((project, index) => (
              <article
                key={project.id}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                <Link
                  href={`/projects/${projectSlug(project.title)}`}
                  className="absolute inset-0 z-10"
                  aria-label={`Read the ${project.title} case study`}
                >
                  <span className="sr-only">Read {project.title}</span>
                </Link>
                <div className="relative overflow-hidden border-b border-border/70 bg-muted">
                  <CldImageWrapper
                    src={project.thumbnailUrl || project.image}
                    alt={`${project.title} project preview`}
                    width={900}
                    height={600}
                    preset="large"
                    priority={index < 2}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/25 to-transparent" />
                  <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-transform group-hover:rotate-6">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <span>{project.year}</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-border px-2.5 py-1 normal-case tracking-normal">
                      <span className="size-1.5 rounded-full bg-primary" />
                      {project.status || "Case study"}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-medium">{project.tagline}</p>
                  <p className="mt-4 line-clamp-3 leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 4).map((technology) => (
                      <li
                        key={technology.name}
                        className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {technology.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
