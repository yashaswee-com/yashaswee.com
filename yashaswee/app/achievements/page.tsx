import Link from "next/link";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { ACHIEVEMENTS } from "@/features/achievements";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { Locale } from "@/lib/enums";

export const metadata = generateSiteMetadata({
  title: "Engineering Achievements",
  description:
    "Verified engineering, research, competition, scholarship, and leadership achievements of Yashaswee Kesharwani.",
  path: "/achievements",
  locale: Locale.English,
});

export default function AchievementsPage() {
  const achievements = ACHIEVEMENTS.filter((item) => item.public).sort(
    (a, b) => a.priority - b.priority
  );

  return (
    <main className="container py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <header className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-semibold md:text-6xl">
            Engineering achievements
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Dated, source-linked outcomes across software engineering,
            hackathons, research conventions, and academic excellence.
          </p>
        </header>
        <div className="mt-14 space-y-10">
          {achievements.map((achievement) => {
            const image = achievement.thumbnailUrl || achievement.image;
            return (
              <article
                id={achievement.id}
                key={achievement.id}
                className="scroll-mt-24 overflow-hidden rounded-2xl border bg-card"
              >
                {image && (
                  <CldImageWrapper
                    src={image}
                    alt={achievement.title}
                    width={1200}
                    height={600}
                    preset="large"
                    className="aspect-[2/1] w-full object-cover"
                  />
                )}
                <div className="p-6 md:p-8">
                  <p className="text-sm font-medium text-primary">
                    {achievement.date} · {achievement.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    {achievement.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    {achievement.number} · {achievement.status}
                  </p>
                  <p className="mt-5 leading-7">{achievement.description}</p>
                  {achievement.url && (
                    <a
                      href={achievement.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      View source
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
