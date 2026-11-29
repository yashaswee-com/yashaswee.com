import Link from "next/link";

import { CldImageWrapper } from "@/components/ui/cld-image";
import { GALLERY_ITEMS } from "@/features/gallery";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { Locale } from "@/lib/enums";

export const metadata = generateSiteMetadata({
  title: "Engineering Project Gallery",
  description:
    "A dated visual gallery of Yashaswee Kesharwani's engineering projects, competitions, research events, and milestones.",
  path: "/gallery",
  locale: Locale.English,
});

export default function GalleryPage() {
  return (
    <main className="container py-20">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <header className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-semibold md:text-6xl">
            Project gallery
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Engineering demonstrations, competitions, research events, and
            moments behind the work.
          </p>
        </header>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.filter((item) => item.public)
            .sort((a, b) => a.priority - b.priority)
            .map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border bg-card"
              >
                <CldImageWrapper
                  src={item.thumbnailUrl || item.image || ""}
                  alt={item.title}
                  width={720}
                  height={480}
                  preset="large"
                  className="aspect-[3/2] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-sm font-medium text-primary">
                    {item.category}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
                  <p className="mt-3 text-muted-foreground">
                    {item.description}
                  </p>
                  <Link
                    href={item.href || "/achievements"}
                    className="mt-5 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    View related achievement
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </div>
    </main>
  );
}
