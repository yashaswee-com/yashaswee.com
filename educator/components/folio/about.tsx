"use client";

// import { Code, Database, Zap } from "lucide-react";
import { FaDownload } from "react-icons/fa";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/data/testimonial";

import { AppleHelloEnglishEffect } from "../ui/shadcn-io/apple-hello-effect";
import { RainbowButton } from "../magicui/rainbow-button";
import { AvatarGroup, AvatarGroupTooltip } from "../ui/shadcn-io/avatar-group";

// import { BackgroundBeams } from "@/components/aceternity/background-beams";
// import { FlickeringGrid } from "@/components/magicui/flickering-grid";
// import { CldImageWrapper } from "@/components/ui/cld-image";

const About = () => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* <Card className="bg-primary dark:bg-background relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full">
            <FlickeringGrid
              className="absolute inset-0 h-full w-full"
              squareSize={4}
              gridGap={6}
              flickerChance={0.3}
              color="rgb(255, 255, 255)"
              maxOpacity={0.1}
            />
            <CardContent className="flex h-full flex-col justify-end p-6">
              <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                I hail from Assam
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Zap className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border relative h-60 overflow-hidden rounded-3xl border md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-[600px]">
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756108939/i-come-from_bsijau.png"
              alt="I hail from Assam"
              className="absolute inset-0 h-full w-full object-cover"
              preset="medium"
              priority={true}
            />
            <CardContent className="z-10 flex h-full flex-col justify-end p-6">
              <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                I hail from Assam
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Zap className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border relative h-60 overflow-hidden rounded-3xl border md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-[600px]">
            <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756110181/SCR-20250825-mjpr_lsrw0h.jpg"
              alt="Engineer At Scale"
              className="absolute inset-0 h-full w-full object-cover"
              preset="large"
              priority={true}
            />
            <CardContent className="z-10 flex h-full flex-col justify-end p-6">
              <h2 className="text-left text-lg font-medium text-white">
                Engineer At Scale.
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Database className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary dark:bg-background relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full"> */}
          {/* <CldImageWrapper
              src="https://res.cloudinary.com/dmkku8emk/image/upload/v1756107866/my-workplace_ymbivs.png"
              alt="Join The Future"
              className="absolute inset-0 h-full w-full object-cover object-bottom"
              preset="large"
              priority={true}
            />
            <CardContent className="flex h-full flex-col justify-end p-6">
              <h2 className="text-primary-foreground dark:text-foreground text-left text-lg font-medium">
                Join The Future.
              </h2>
              <div className="absolute left-6 top-6 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 dark:bg-black/20">
                  <Code className="h-5 w-5 text-white dark:text-white" />
                </div>
              </div>
            </CardContent>
            <BackgroundBeams />
          </Card> */}

          <Card className="relative col-span-1 h-60 rounded-3xl md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-3">
            <CardContent className="flex h-full flex-col items-center justify-center p-6">
              <div className="mb-3">
                <span className="text-4xl font-bold md:text-3xl lg:text-4xl">
                  5
                </span>
                <span className="align-top text-2xl font-bold md:text-xl lg:text-3xl">
                  +
                </span>
              </div>
              <p className="text-muted-foreground mb-4 text-left text-sm md:text-sm">
                Professional Projects
              </p>
              <div className="flex -space-x-2">
                {/* {TESTIMONIALS.map((testimonial) => (
                  <Avatar
                    key={testimonial.id}
                    className="border-border h-8 w-8 border-2 md:h-8 md:w-8 lg:h-10 lg:w-10"
                  >
                    <AvatarImage src={testimonial.image} />
                    <AvatarFallback>
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                ))} */}
                <AvatarGroup variant="motion" className="h-12 -space-x-3">
                  {TESTIMONIALS.map((avatar, index) => (
                    <Avatar
                      key={index}
                      className="size-12 border-3 border-background"
                    >
                      <AvatarImage src={avatar.image} />
                      <AvatarFallback>{avatar.name.charAt(0)}</AvatarFallback>
                      <AvatarGroupTooltip className="text-white italic">
                        <p>{avatar.role}</p>
                      </AvatarGroupTooltip>
                    </Avatar>
                  ))}
                </AvatarGroup>
              </div>
            </CardContent>
          </Card>

          <Card className="relative col-span-1 h-60 overflow-hidden rounded-3xl md:col-span-3 md:row-span-1 md:h-[300px] lg:col-span-5">
            <div className="flex h-full flex-col items-center justify-center p-6">
              <div className="flex w-full h-screen flex-col justify-center items-center gap-16">
                <AppleHelloEnglishEffect speed={1.1} />
              </div>
            </div>
          </Card>

          <Card className="bg-muted relative col-span-1 h-60 rounded-3xl md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-4">
            <CardContent className="flex h-full flex-col items-center justify-center p-6">
              <p className="text-muted-foreground mb-4 text-left text-sm md:text-sm italic">
                Check out my CV
              </p>
              <RainbowButton>
                Download Resume <FaDownload />
              </RainbowButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export { About };
