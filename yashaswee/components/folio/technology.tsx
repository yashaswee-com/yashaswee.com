import { Technology as TechnologyFeature } from "@/features/technology";

interface TechnologyProps {
  technologies?: Parameters<typeof TechnologyFeature>[0]["technologies"];
  title?: string;
  description?: string;
}

const Technology = (props: TechnologyProps) => {
  return <TechnologyFeature {...props} />;
};

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <HeadingWithIcon
              icon={SITE.section.technology.icon}
              className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6"
            >
              {title}
            </HeadingWithIcon>
            <p className="mb-4 text-muted-foreground italic">{description}</p>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
              aria-label="Previous technology"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
              aria-label="Next technology"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative w-full max-w-full md:left-[-1rem]"
        >
          <CarouselContent className="hide-scrollbar w-full max-w-full md:-mr-4 md:ml-8 2xl:ml-[max(8rem,calc(50vw-700px+1rem))] 2xl:mr-[max(0rem,calc(50vw-700px-1rem))] pl-16">
            {featuredTechnologies.map((tech) => (
              <CarouselItem key={tech.id} className="ml-8 md:max-w-[400px]">
                <div className="group rounded-md border border-border p-6 h-full">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <TechnologyIcon iconName={tech.icon} label={tech.label} />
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
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { Technology };
