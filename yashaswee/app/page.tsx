import { generateMetadata as generateMetadataConfig } from "@/lib/config";
import {
  fetchConstantsServer,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
import { PortfolioHome } from "@/components/portfolio-home";
import { Locale } from "@/lib/enums";

export async function generateMetadata() {
  // Fetch constants from database (server-side)
  const { siteConfig } = await fetchConstantsServer();

  const site = siteConfig || FALLBACK_SITE;

  return generateMetadataConfig({
    title: site.name,
    description: site.description,
    image: site.image,
    path: "/",
    locale: Locale.English,
  });
}

export default function Home() {
  return <PortfolioHome />;
}
