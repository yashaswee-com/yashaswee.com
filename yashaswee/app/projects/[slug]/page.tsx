import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  FaClock,
  Star,
  User,
} from "@/components/icons";
import { CldImageWrapper } from "@/components/ui/cld-image";
import { ProjectTableOfContents } from "@/features/projects/components/project-table-of-contents";
import { AUTHOR } from "@/features/constants/data/constants";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { baseURL } from "@/lib/config/brand";
import { Locale } from "@/lib/enums";
import {
  getProjectForRoute,
  getProjectsForRoutes,
} from "@/lib/portfolio/project-content";
import { projectSlug } from "@/lib/portfolio/project-routes";
import { calculateReadingTime } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjectsForRoutes();
  return projects.map((project) => ({ slug: projectSlug(project.title) }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectForRoute(slug);
  if (!project) notFound();

  return generateSiteMetadata({
    title: `${project.title} — ${project.tagline}`,
    description: project.description,
    image: project.thumbnailUrl || project.image,
    path: `/projects/${slug}`,
    locale: Locale.English,
  });
}

function sectionId(title: string) {
  return `project-${projectSlug(title)}`;
}

function ArticleContent({ content }: { content: string }) {
  const lines = content
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const bulletLines = lines.filter((line) => line.startsWith("•"));

  if (bulletLines.length === lines.length && bulletLines.length) {
    return (
      <ul className="mt-5 space-y-3">
        {bulletLines.map((line) => (
          <li key={line} className="flex gap-3 text-muted-foreground">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
            <span className="leading-7">{line.slice(1).trim()}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="mt-5 space-y-4 text-base leading-8 text-muted-foreground sm:text-lg">
      {lines.map((line, index) => (
        <p key={`${line}-${index}`}>{line.replace(/^•\s*/, "")}</p>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectForRoute(slug);
  if (!project) notFound();

  const articleSections = [
    { title: "Overview", content: project.description, id: "project-overview" },
    ...(project.accordion ?? []).map((section) => ({
      ...section,
      id: sectionId(section.title),
    })),
    {
      title: "Technology and team",
      content: "",
      id: "project-technology-and-team",
    },
  ];
  const tocSections = articleSections.map(({ title, id }) => ({ title, id }));
  const articleText = articleSections
    .map((section) => `${section.title} ${section.content}`)
    .join(" ");
  const readingTime = calculateReadingTime(articleText);
  const updatedAt = project.updatedAt
    ? new Date(project.updatedAt).toISOString().slice(0, 10)
    : undefined;
  const pageUrl = `${baseURL}/projects/${slug}`;
  const summaryPrompt = `Read this project case study: ${pageUrl}\n\nSummarize the project, explain who it is useful for, and list its most important engineering decisions and outcomes. Base the answer only on the linked public page.`;
  const providers = [
    {
      name: "ChatGPT",
      domain: "chatgpt.com",
      href: `https://chatgpt.com/?q=${encodeURIComponent(summaryPrompt)}`,
    },
    {
      name: "Claude",
      domain: "claude.ai",
      href: `https://claude.ai/new?q=${encodeURIComponent(summaryPrompt)}`,
    },
    {
      name: "Perplexity",
      domain: "perplexity.ai",
      href: `https://www.perplexity.ai/search?q=${encodeURIComponent(summaryPrompt)}`,
    },
    {
      name: "Grok",
      domain: "grok.com",
      href: `https://grok.com/?q=${encodeURIComponent(summaryPrompt)}`,
    },
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseURL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${baseURL}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: project.title,
        description: project.description,
        articleBody: articleText,
        image: project.thumbnailUrl || project.image,
        mainEntityOfPage: pageUrl,
        author: {
          "@type": "Person",
          name: AUTHOR.fullName,
          url: baseURL,
        },
        ...(updatedAt ? { dateModified: updatedAt } : {}),
      },
      {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        image: project.thumbnailUrl || project.image,
        url: pageUrl,
        ...(project.url ? { sameAs: project.url } : {}),
      },
    ],
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
            .replaceAll("<", "\\u003c")
            .replaceAll(">", "\\u003e"),
        }}
      />

      <article className="mx-auto max-w-[1440px] border-x border-border/70">
        <header className="border-b border-border/70">
          <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 md:py-20 lg:px-16">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <Link href="/projects" className="hover:text-foreground">
                Projects
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="text-foreground" aria-current="page">
                {project.title}
              </span>
            </nav>

            <div className="mt-12 max-w-5xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em]">
                  <span className="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
                  {project.status || "Project case study"}
                </span>
                <span className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground">
                  {project.year}
                </span>
              </div>
              <h1 className="mt-8 text-balance text-5xl font-semibold tracking-[-0.05em] sm:text-6xl md:text-7xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-4xl text-xl leading-8 text-muted-foreground sm:text-2xl sm:leading-10">
                {project.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border/70 py-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <FaClock className="size-4" />
                  {readingTime} min read
                </span>
                <span className="inline-flex items-center gap-2">
                  <User className="size-4" />
                  {AUTHOR.fullName}
                </span>
                <time
                  dateTime={updatedAt ?? project.year}
                  className="inline-flex items-center gap-2"
                >
                  <Calendar className="size-4" />
                  Updated {updatedAt ?? project.year}
                </time>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Star className="size-4 text-primary" />
                  Summarize with AI
                </span>
                {providers.map((provider) => (
                  <a
                    key={provider.name}
                    href={provider.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                  >
                    {}
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${provider.domain}&sz=32`}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 opacity-80 transition-opacity group-hover:opacity-100"
                    />
                    {provider.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:px-10 md:py-20 lg:grid-cols-[minmax(0,1fr)_240px] lg:px-16 xl:gap-20">
          <div className="min-w-0">
            <CldImageWrapper
              src={project.thumbnailUrl || project.image}
              alt={`${project.title} project interface`}
              width={1400}
              height={900}
              preset="large"
              priority
              className="aspect-[16/10] w-full rounded-2xl border border-border bg-muted object-cover shadow-sm"
            />

            <div className="mt-12 max-w-3xl">
              {articleSections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-border/70 py-10 first:pt-0"
                >
                  <div className="flex items-start gap-5">
                    <span className="mt-1 font-mono text-sm text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-3xl font-semibold tracking-tight">
                        {section.title}
                      </h2>
                      {section.content ? (
                        <ArticleContent content={section.content} />
                      ) : (
                        <div className="mt-7 grid gap-5 sm:grid-cols-2">
                          <div className="rounded-2xl border border-border bg-muted/25 p-5">
                            <h3 className="font-semibold">Technology</h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {project.technologies?.map((technology) => (
                                <li
                                  key={technology.name}
                                  className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground"
                                >
                                  {technology.name}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-2xl border border-border bg-muted/25 p-5">
                            <h3 className="font-semibold">Contributors</h3>
                            <ul className="mt-4 space-y-3">
                              {project.collaborators.map((collaborator) => (
                                <li
                                  key={`${collaborator.name}-${collaborator.role}`}
                                >
                                  <span className="font-medium">
                                    {collaborator.name}
                                  </span>
                                  <span className="block text-sm text-muted-foreground">
                                    {collaborator.role}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Explore the project
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  See {project.title} in action
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    Visit project
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                <Link
                  href="/#contact"
                  className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Discuss a similar project
                </Link>
              </div>
            </div>
          </div>

          <aside className="order-first lg:order-none">
            <div className="sticky top-28">
              <ProjectTableOfContents sections={tocSections} />
              {project.components?.length ? (
                <div className="mt-10 border-t border-border pt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Built with
                  </p>
                  <ul className="mt-5 space-y-4">
                    {project.components.slice(0, 4).map((component) => (
                      <li
                        key={component.name}
                        className="flex items-start gap-3"
                      >
                        <CldImageWrapper
                          src={component.image}
                          alt=""
                          width={36}
                          height={36}
                          preset="thumbnail"
                          className="size-9 rounded-lg border bg-background object-contain p-1"
                        />
                        <div>
                          <p className="text-sm font-medium">
                            {component.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {component.title}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
