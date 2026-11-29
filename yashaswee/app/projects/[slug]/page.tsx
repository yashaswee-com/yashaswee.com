import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { baseURL } from "@/lib/config/brand";
import { Locale } from "@/lib/enums";
import {
  getCaseStudyProject,
  getCaseStudyProjects,
  projectSlug,
} from "@/lib/portfolio/project-routes";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({
    slug: projectSlug(project.title),
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyProject(slug);
  if (!project) notFound();

  return generateSiteMetadata({
    title: `${project.title} — ${project.tagline}`,
    description: project.description,
    image: project.thumbnailUrl || project.image,
    path: `/projects/${slug}`,
    locale: Locale.English,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getCaseStudyProject(slug);
  if (!project) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    creator: { "@type": "Person", "@id": `${baseURL}/#person` },
    image: project.thumbnailUrl || project.image,
    url: `${baseURL}/projects/${slug}`,
    ...(project.url ? { sameAs: project.url } : {}),
  };

  return (
    <main className="container py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
            .replaceAll("<", "\\u003c")
            .replaceAll(">", "\\u003e"),
        }}
      />
      <article className="mx-auto max-w-5xl">
        <Link
          href="/projects"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← All projects
        </Link>
        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {project.year} · {project.status}
          </p>
          <h1 className="mt-3 text-4xl font-semibold md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
              >
                Visit project
              </a>
            )}
            <Link
              href="/#contact"
              className="rounded-md border px-4 py-2 font-medium hover:bg-muted"
            >
              Discuss a similar project
            </Link>
          </div>
        </header>

        <CldImageWrapper
          src={project.thumbnailUrl || project.image}
          alt={`${project.title} project preview`}
          width={1200}
          height={800}
          preset="large"
          priority
          className="mt-12 aspect-[3/2] w-full rounded-2xl border object-cover"
        />

        <section className="mt-12 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">Overview</h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              {project.description}
            </p>
            {project.accordion?.map((section) => (
              <section key={section.title} className="mt-10">
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
          <aside className="h-fit rounded-xl border bg-muted/30 p-6">
            <h2 className="text-xl font-semibold">Technology</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {project.technologies?.map((technology) => (
                <li key={technology.name}>{technology.name}</li>
              ))}
            </ul>
            <h2 className="mt-8 text-xl font-semibold">Contributors</h2>
            <ul className="mt-4 space-y-3">
              {project.collaborators.map((collaborator) => (
                <li key={`${collaborator.name}-${collaborator.role}`}>
                  <span className="font-medium">{collaborator.name}</span>
                  <span className="block text-sm text-muted-foreground">
                    {collaborator.role}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </article>
    </main>
  );
}
