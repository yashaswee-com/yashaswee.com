import { generateMetadata as generateMetadataConfig } from "@/lib/config";
import {
  fetchConstantsServer,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
import { PortfolioHome } from "@/components/portfolio-home";
import { loadPortfolioSnapshot } from "@/lib/content/portfolio-snapshot";
import { Locale } from "@/lib/enums";

export async function generateMetadata() {
  const snapshot = await loadPortfolioSnapshot();
  const { siteConfig } = snapshot?.constants ?? (await fetchConstantsServer());

  const site = siteConfig || FALLBACK_SITE;

  return generateMetadataConfig({
    title: site.name,
    description: site.description,
    image: site.image,
    path: "/",
    locale: Locale.English,
  });
}

export default async function Home() {
  const snapshot = await loadPortfolioSnapshot();
  return <PortfolioHome snapshot={snapshot} />;
}
