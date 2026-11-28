import { baseURL } from "@/lib/config";
import { SUPPORTED_LOCALES, localePath } from "@/lib/i18n/config";

export default function sitemap() {
  return SUPPORTED_LOCALES.map((locale) => ({
    url: `${baseURL}${localePath(locale)}`,
    changeFrequency: "weekly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        ...Object.fromEntries(
          SUPPORTED_LOCALES.map((item) => [
            item,
            `${baseURL}${localePath(item)}`,
          ])
        ),
        "x-default": `${baseURL}/`,
      },
    },
  }));
}
