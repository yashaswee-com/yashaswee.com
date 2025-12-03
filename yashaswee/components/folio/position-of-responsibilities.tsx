import { PositionOfResponsibilities as PositionOfResponsibilitiesFeature } from "@/features/position-of-responsibility";

interface PositionOfResponsibilitiesProps {
  title?: string;
  description?: string;
  positionItems?: Parameters<typeof PositionOfResponsibilitiesFeature>[0]["positionItems"];
}

const PositionOfResponsibilities = (props: PositionOfResponsibilitiesProps) => {
  return <PositionOfResponsibilitiesFeature {...props} />;
};

  return (
    <section className="py-8">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <HeadingWithIcon
              icon={SITE.section.positionOfResponsibilities.icon}
              className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6"
            >
              {title}
            </HeadingWithIcon>
            <p className="mb-4 text-muted-foreground italic">{description}</p>
          </div>
        </div>
        <div className="mt-20">
          {featuredItems.map((item, idx) => (
            <div key={item.id}>
              <div className="grid gap-16 lg:grid-cols-3 xl:gap-24">
                <div className="flex flex-col gap-10 border-border lg:col-span-2 lg:border-r lg:pr-16 xl:pr-24 sm:flex-row">
                  <CldImageWrapper
                    src={
                      item.image ||
                      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756084444/mentorship-6_fgcv0z.png"
                    }
                    alt={item.author}
                    className="aspect-29/35 h-full w-full max-w-60 rounded-2xl object-cover"
                    preset="medium"
                    width={240}
                    height={350}
                  />
                  <div className="flex h-full flex-col justify-between gap-10">
                    <span className="sm:text-xl italic">
                      {item.content.length > 200
                        ? `${item.content.substring(0, 200)}...`
                        : item.content}
                    </span>
                    <div className="flex items-end gap-6">
                      <div className="flex flex-col gap-1">
                        <p className="text-lg font-semibold text-primary">
                          {item.author}
                        </p>
                        <p className="text-muted-foreground">{item.role}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.organization}
                        </p>
                      </div>
                      <CldLogoImage
                        src={item.logo}
                        alt={`${item.organization} logo`}
                        className="h-16 w-16"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-10 self-center lg:flex-col">
                  {item.metrics.map((metric: Metric) => (
                    <div key={metric.label} className="flex flex-col gap-2">
                      <p className="text-4xl font-medium text-foreground sm:text-6xl">
                        <CountingNumber
                          number={metric.value}
                          inView={true}
                          transition={{ stiffness: 100, damping: 30 }}
                        />
                        <span className="text-muted-foreground text-4xl">
                          {metric.unit}
                        </span>
                      </p>
                      <p className="font-semibold text-primary">
                        {metric.label}
                      </p>
                      <p className="text-muted-foreground">
                        {metric.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {idx !== featuredItems.length - 1 && (
                <Separator className="my-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { PositionOfResponsibilities };
