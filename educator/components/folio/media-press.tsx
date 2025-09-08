import { ArrowRight } from "lucide-react";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { MEDIA_PRESS, Post } from "@/data/media-press";
import { SITE } from "@/data/constants";
import { Card } from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LinkPreview } from "../aceternity/link-preview";
import { HeadingWithIcon } from "../ui/heading";
interface MediaPressProps {
  heading?: string;
  description?: string;
  posts?: Post[];
}
//TODO: add only paper cut links only of newspaper
const MediaPress = ({
  heading = SITE.section.mediaPress.title,
  description = SITE.section.mediaPress.description,
  posts = MEDIA_PRESS,
}: MediaPressProps) => {
  // Don't render if no posts
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container flex flex-col items-center gap-16">
        <div className="text-center">
          <HeadingWithIcon
            icon={SITE.section.mediaPress.icon}
            className="mx-auto mb-6 text-3xl font-semibold text-pretty md:text-4xl lg:max-w-3xl"
          >
            {heading}
          </HeadingWithIcon>
          <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>

        <div className="grid gap-y-10 sm:grid-cols-12 sm:gap-y-12 md:gap-y-16 lg:gap-y-20">
          {posts
            .sort((a, b) => b.priority - a.priority)
            .filter((a) => a.featured)
            .map((post) => (
              <Card
                key={post.id}
                className="order-last border-0 bg-transparent shadow-none sm:order-first sm:col-span-12 lg:col-span-10 lg:col-start-2"
              >
                <div className="grid gap-y-6 sm:grid-cols-10 sm:gap-x-5 sm:gap-y-0 md:items-center md:gap-x-8 lg:gap-x-12">
                  <div className="sm:col-span-5">
                    <div className="mb-4 md:mb-6">
                      <div className="flex flex-wrap gap-3 text-xs tracking-wider text-muted-foreground uppercase md:gap-5 lg:gap-6">
                        {post.tags?.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold md:text-2xl lg:text-3xl">
                      <a
                        href={post.url}
                        target="_blank"
                        className="hover:underline"
                      >
                        {post.title}
                      </a>
                    </h3>
                    <p className="mt-4 text-muted-foreground md:mt-5 italic">
                      {post.summary}
                    </p>
                    <div className="mt-6 flex items-center space-x-4 text-sm md:mt-8">
                      <Avatar
                        key={post.publisher}
                        className="size-12 border-3 border-background"
                      >
                        <AvatarImage src={post.publisherLogo} alt="" />
                        <AvatarFallback>
                          {post.publisher.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">
                        {post.publisher}
                      </span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{post.date}</span>
                    </div>
                    <div className="mt-6 flex items-center space-x-2 md:mt-8">
                      <LinkPreview
                        url={post.url}
                        className="font-semibold italic"
                      >
                        <div className="flex items-center">
                          Read full article about {post.title}
                          <ArrowRight className="ml-2 size-4 transition-transform" />
                        </div>
                      </LinkPreview>
                    </div>
                  </div>
                  <div className="order-first sm:order-last sm:col-span-5">
                    <a href={post.url} target="_blank" className="block">
                      <div className="aspect-16/9 overflow-clip rounded-lg border border-border">
                        <CldImageWrapper
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover object-top transition-opacity duration-200 fade-in hover:opacity-70"
                          preset="medium"
                          width={600}
                          height={400}
                        />
                      </div>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
};

export { MediaPress };
