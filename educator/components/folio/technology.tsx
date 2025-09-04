import { ArrowUpRight } from "lucide-react";

import { TECHNOLOGIES } from "@/data/technology";
import { SITE } from "@/data/constants";
import { getPublicItems } from "@/lib/filtering";

import { LinkPreview } from "../aceternity/link-preview";
import { TextAnimate } from "../magicui/text-animate";

// Mapping technology names to Devicon class names
const getDeviconClass = (iconName: string): string => {
  const iconMap: Record<string, string> = {
    react: "devicon-react-original",
    nextjs: "devicon-nextjs-plain",
    nodejs: "devicon-nodejs-plain",
    mongodb: "devicon-mongodb-plain",
    docker: "devicon-docker-plain",
    gsap: "devicon-gsap-original",
    firebase: "devicon-firebase-plain",
    postgresql: "devicon-postgresql-plain",
    aws: "devicon-amazonwebservices-original",
    gcp: "devicon-googlecloud-plain",
    redis: "devicon-redis-plain",
    python: "devicon-python-plain",
    java: "devicon-java-plain",
    tanstack: "devicon-tanstack-plain",
    node: "devicon-nodejs-plain",
    langgraph: "devicon-langgraph-original",
    langchain: "devicon-langchain-original",
    typescript: "devicon-typescript-plain",
    tailwindcss: "devicon-tailwindcss-plain",
    javascript: "devicon-javascript-plain",
  };

  return iconMap[iconName] || "devicon-javascript-plain";
};

interface TechnologyProps {
  technologies?: typeof TECHNOLOGIES;
  title?: string;
  description?: string;
}

const Technology = ({
  technologies = TECHNOLOGIES,
  title = SITE.section.technology.title,
  description = SITE.section.technology.description,
}: TechnologyProps) => {
  // Filter technologies using the three-level filtering system
  const filteredTechnologies = getPublicItems(technologies);

  // Don't render if no technologies after filtering
  if (!filteredTechnologies || filteredTechnologies.length === 0) {
    return null;
  }

  // Filter featured technologies for display
  const featuredTechnologies = filteredTechnologies.filter(
    (tech) => tech.featured
  );

  return (
    <section className="py-8">
      <div className="container">
        <h2 className="mb-5 text-2xl font-semibold md:text-3xl">
          <TextAnimate animation="blurInUp" by="character" once>
            {title}
          </TextAnimate>{" "}
        </h2>
        <p className="text-lg italic text-muted-foreground">{description}</p>

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {featuredTechnologies.map((tech) => (
            <div
              key={tech.id}
              className="group rounded-md border border-border p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <i
                      className={`${getDeviconClass(tech.icon)} text-2xl text-white dark:text-white`}
                    ></i>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    {tech.label}
                  </span>
                </div>
                <ArrowUpRight className="size-4 -translate-x-2 translate-y-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <div className="mt-4">
                <h3 className="mb-1 font-semibold">
                  <LinkPreview
                    url={tech.href}
                    className="mb-1 font-semibold text-primary"
                  >
                    {tech.label}
                  </LinkPreview>{" "}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Technology };
