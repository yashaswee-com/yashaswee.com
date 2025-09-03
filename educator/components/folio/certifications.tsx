import { SITE } from "@/data/constants";
import { CERTIFICATIONS, CertificationItem } from "@/data/certifications";
import { CldLogoImage } from "@/components/ui/cld-image";
interface StudentOutreachProps {
  heading?: string;
  description?: string;
  certificationItems?: CertificationItem[];
}

//todo: add the date of completion logo of the organisation
const Certifications = ({
  heading = SITE.section.studentOutreach.title,
  description = SITE.section.studentOutreach.description,
  certificationItems = CERTIFICATIONS,
}: StudentOutreachProps) => {
  return (
    <section className="py-8">
      <div className="container max-w-7xl">
        <h2 className="text-3xl font-medium lg:text-4xl">{heading}</h2>
        <p className="max-w-lg text-muted-foreground">{description}</p>
        <div className="mt-20 grid gap-9 lg:grid-cols-2">
          {certificationItems
            .filter((a) => a.featured)
            .sort((a, b) => b.priority - a.priority)
            .map((certificationItem) => (
              <div
                key={certificationItem.id}
                className="flex flex-col justify-between rounded-lg bg-accent"
              >
                <div className="flex justify-between gap-10 border-b">
                  <div className="flex flex-col justify-between gap-14 py-6 pl-4 md:py-10 md:pl-8 lg:justify-normal">
                    <p className="text-xs text-muted-foreground">
                      {certificationItem.title}
                    </p>

                    <h3 className="text-2xl md:text-4xl lg:text-6xl font-semibold">
                      {certificationItem.organization}
                    </h3>
                  </div>
                  <div className="md:1/3 w-2/5 shrink-0 rounded-r-lg border-l">
                    <CldLogoImage
                      src={certificationItem.image}
                      alt={certificationItem.organization}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-4 text-muted-foreground md:p-8 italic">
                  {certificationItem.description}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export { Certifications };
