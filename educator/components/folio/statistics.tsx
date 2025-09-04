import { SITE } from "@/data/constants";
import { Stat, STATISTICS } from "@/data/statistics";

import { TextAnimate } from "../magicui/text-animate";
import { CountingNumber } from "../ui/shadcn-io/counting-number";

interface Stats8Props {
  heading?: string;
  description?: string;
  stats?: Stat[];
}

const Statistics = ({
  heading = SITE.section.statistic.title,
  description = SITE.section.statistic.description,
  stats = STATISTICS,
}: Stats8Props) => {
  // Don't render if no stats
  if (!stats || stats.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold md:text-4xl">
            <TextAnimate animation="blurInUp" by="character" once>
              {heading}
            </TextAnimate>
          </h2>
          <p>{description}</p>
          {/* <a
            href={link.url}
            className="flex items-center gap-1 font-bold hover:underline"
          >
            {link.text}
            <ArrowRight className="h-auto w-4" />
          </a> */}
        </div>
        <div className="mt-14 grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-5">
              <div className="text-6xl font-bold">
                <CountingNumber
                  number={stat.value}
                  inView={true}
                  transition={{ stiffness: 100, damping: 30 }}
                />
                <span className="text-muted-foreground text-5xl">
                  <kbd>{stat.unit}</kbd>
                </span>
              </div>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Statistics };
