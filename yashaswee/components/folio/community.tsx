import { ArrowUpRight } from "lucide-react";

import { EDUCATOR, SITE } from "@/features/constants";

import { LinkPreview } from "../aceternity/link-preview";
import { HeadingWithIcon } from "../ui/heading";

interface CommunityProps {
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
    description: string;
  }>;
  title?: string;
  description?: string;
}

const Community = ({
  socialLinks = EDUCATOR.socialLinks,
  title = SITE.section.community.title,
  description = SITE.section.community.description,
}: CommunityProps) => {
  // Don't render if no social links
  if (!socialLinks || socialLinks.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <HeadingWithIcon
          icon={SITE.section.community.icon}
          className="mb-5 text-2xl font-semibold md:text-3xl"
        >
          {title}
        </HeadingWithIcon>
        <p className="font-medium text-muted-foreground md:text-xl italic">
          {description}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((link, index) => (
            <div
              key={index}
              className="group rounded-md border border-border p-6"
            >
              <div className="flex items-center justify-between gap-4">
                {link.icon}
                <ArrowUpRight className="size-4 -translate-x-2 translate-y-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <div className="mt-4">
                <h3 className="mb-1 font-semibold">
                  <LinkPreview
                    url={link.href}
                    className="mb-1 font-semibold text-primary"
                  >
                    {link.label}
                  </LinkPreview>{" "}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {link.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Community };
