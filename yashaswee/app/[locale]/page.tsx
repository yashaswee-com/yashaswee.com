import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PortfolioHome } from "@/components/portfolio-home";
import { loadPortfolioSnapshot } from "@/lib/content/portfolio-snapshot";
import { Locale } from "@/lib/enums";
import { generateMetadata as generateSiteMetadata } from "@/lib/config";
import { isLocale, SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";
import { SITE } from "@/features/constants";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }
  const locale = localeParam as Locale;
  const localized = messages[locale];

  return generateSiteMetadata({
    title: `${SITE.name} — ${localized.sections.projects.title}`,
    description: localized.hero.tagline,
    image: SITE.image,
    path: locale === Locale.English ? "/" : `/${locale}`,
    locale,
  });
}

export default async function LocalizedHome({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const snapshot = await loadPortfolioSnapshot();
  return <PortfolioHome locale={locale} snapshot={snapshot} />;
}
