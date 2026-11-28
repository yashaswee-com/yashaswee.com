import React from "react";

import { ArrowUpRight, ChevronRight, ChevronUp } from "@/components/icons";
// import { CldImageWrapper } from "@/components/ui/cld-image";
import { HIGHLIGHTS } from "@/features/highlights";
import { Related } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getFeaturedItems } from "@/lib/filtering";

import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { TextReveal } from "../magicui/text-reveal";
import { RainbowButton } from "../magicui/rainbow-button";

// Get the first featured highlight
const DATA = getFeaturedItems(HIGHLIGHTS, 1)[0];

interface FeaturedHighlightProps {
  title?: string;
  category?: string;
  description?: string;
  image?: string;
  related?: Related[];
  url?: string;
}

const FeaturedHighlight = ({
  title = DATA?.title,
  category = "Open Source",
  description = DATA?.description,
  // image = DATA?.image,
  related = DATA?.related,
  url = DATA?.url,
}: FeaturedHighlightProps) => {
  // Don't render if no featured highlight
  if (!DATA) {
    return null;
  }

  return (
    <section className="bg-background py-32">
      <div className="px-0! container relative flex flex-col items-center lg:pt-8">
        <DottedDiv>
          <div className="grid lg:grid-cols-2">
            {/* Left Content */}
            <div className="flex w-full flex-col gap-8 px-10 py-20 md:px-14">
              <Badge
                variant="outline"
                className="flex w-fit cursor-pointer items-center gap-4 rounded-full px-6 py-2 transition-all ease-in-out hover:gap-6"
              >
                <span className="text-muted-foreground text-sm font-medium tracking-tight">
                  {category}
                </span>
                <ChevronRight className="size-4!" />
              </Badge>
              <h1 className="text-5xl font-semibold tracking-tighter md:text-7xl">
                {/* <TextAnimate animation="blurInUp" by="character" once>
                  {title}
                </TextAnimate> */}

                <TextReveal className="font-bold italic tracking-tight">
                  {title}
                </TextReveal>
              </h1>

              <AvatarGroup variant="motion" className="h-12 -space-x-3">
                {related.map((avatar, index) => (
                  <Avatar
                    key={index}
                    className="size-12 border-3 border-background"
                  >
                    <AvatarImage src={avatar.avatar} />
                    <AvatarFallback>{avatar.name.charAt(0)}</AvatarFallback>
                    <AvatarGroupTooltip className="text-white italic">
                      <p>{avatar.affiliation}</p>
                    </AvatarGroupTooltip>
                  </Avatar>
                ))}
              </AvatarGroup>
              <p className="text-muted-foreground tracking-tight md:text-xl">
                {description}
              </p>
              <div className="flex w-full gap-2">
                <RainbowButton className="text-md bg-primary text-primary-foreground h-12 w-fit rounded-full px-10">
                  View Highlight
                </RainbowButton>
                <Button
                  variant="outline"
                  className="text-md h-12 w-12 rounded-full transition-all ease-in-out hover:rotate-15"
                >
                  <ArrowUpRight />
                </Button>
              </div>
            </div>
            {/* Right Content */}
            <DottedDiv className="group size-full place-self-end p-4 lg:w-4/6">
              <div className="bg-muted/50 group-hover:bg-muted relative h-full w-full p-4 transition-all ease-in-out">
                {/* Bg Image div */}
                <div className="relative h-full w-full overflow-hidden rounded-3xl ">
                  {/* <CldImageWrapper
                    src={image}
                    alt="Highlight image"
                    className="h-full w-full object-cover"
                    preset="large"
                    width={800}
                    height={600}
                  /> */}
                  <div className="absolute inset-0 h-full bg-[linear-gradient(transparent_-100%,var(--primary)_100%)] mix-blend-multiply" />
                </div>

                <div className="absolute top-4 -ml-4 flex h-full w-full flex-col items-center justify-between p-10">
                  <p className="text-white flex w-full items-center text-xl tracking-tighter">
                    Open Source{" "}
                    <span className="bg-background mx-2 h-2.5 w-[1px]" />
                    GitHub
                  </p>
                  <div className="flex flex-col items-center justify-center">
                    <h2 className="text-white text-center text-5xl font-bold tracking-tight italic">
                      Contribution
                    </h2>
                    <div className="bg-background mt-2 h-1 w-6 rounded-full" />
                    <p className="text-white/80 mt-10 max-w-sm px-2 text-center text-lg font-light leading-5 tracking-tighter">
                      This highlight showcases significant open source
                      contributions to the Checkmate project, demonstrating
                      expertise in collaborative development and community
                      engagement.
                    </p>
                  </div>
                  <a
                    href={url}
                    className="text-background group mb-6 flex cursor-pointer flex-col items-center justify-center"
                  >
                    <ChevronUp
                      size={30}
                      className="transition-all ease-in-out group-hover:-translate-y-2 text-white"
                    />
                    <p className="text-white text-xl tracking-tight">
                      View Project
                    </p>
                  </a>
                </div>
              </div>
            </DottedDiv>
          </div>
        </DottedDiv>
      </div>
    </section>
  );
};

export { FeaturedHighlight };

const DottedDiv = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("relative", className)}>
    <div className="-left-25 bg-muted absolute top-4 h-[1.5px] w-[115%]" />
    <div className="-left-25 bg-muted absolute bottom-4 h-[1.5px] w-[115%]" />
    <div className="-top-25 bg-muted absolute left-4 h-[130%] w-[1.5px]" />
    <div className="-top-25 bg-muted absolute right-4 h-[130%] w-[1.5px]" />
    <div className="bg-foreground absolute left-[12.5px] top-[12.5px] z-10 size-2 rounded-full" />
    <div className="bg-foreground absolute right-[12.5px] top-[12.5px] z-10 size-2 rounded-full" />
    <div className="bg-foreground absolute bottom-[12.5px] left-[12.5px] z-10 size-2 rounded-full" />
    <div className="bg-foreground absolute bottom-[12.5px] right-[12.5px] z-10 size-2 rounded-full" />
    {children}
  </div>
);
