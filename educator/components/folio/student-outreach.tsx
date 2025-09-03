import { SITE } from "@/data/constants";
import { OUTREACH, OutreachItem } from "@/data/outreach";
import { CldLogoImage } from "@/components/ui/cld-image";
interface StudentOutreachProps {
  heading?: string;
  description?: string;
  outreachItems?: OutreachItem[];
}

const StudentOutreach = ({
  heading = SITE.section.studentOutreach.title,
  description = SITE.section.studentOutreach.description,
  outreachItems = OUTREACH,
}: StudentOutreachProps) => {
  return (
    <section className="py-8">
      <div className="container max-w-7xl">
        <h2 className="text-3xl font-medium lg:text-4xl">{heading}</h2>
        <p className="max-w-lg text-muted-foreground">{description}</p>
        <div className="mt-20 grid gap-9 lg:grid-cols-2">
          {outreachItems
            .filter((a) => a.featured)
            .sort((a, b) => b.priority - a.priority)
            .map((outreachItem) => (
              <div
                key={outreachItem.id}
                className="flex flex-col justify-between rounded-lg bg-accent"
              >
                <div className="flex justify-between gap-10 border-b">
                  <div className="flex flex-col justify-between gap-14 py-6 pl-4 md:py-10 md:pl-8 lg:justify-normal">
                    <p className="text-xs text-muted-foreground">
                      {outreachItem.title}
                    </p>
                    <h3 className="text-2xl md:text-4xl lg:text-6xl font-semibold">
                      {outreachItem.organization}
                    </h3>
                  </div>
                  <div className="md:1/3 w-2/5 shrink-0 rounded-r-lg border-l">
                    <CldLogoImage
                      src={outreachItem.logo}
                      alt={outreachItem.organization}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-4 text-muted-foreground md:p-8 italic">
                  {outreachItem.impact}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export { StudentOutreach };
