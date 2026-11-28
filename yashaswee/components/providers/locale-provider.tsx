"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

import { Locale } from "@/lib/enums";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";

interface LocaleContextValue {
  locale: Locale;
  content: (typeof messages)[Locale];
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  content: messages[DEFAULT_LOCALE],
});

export function LocaleProvider({
  locale: requestedLocale,
  children,
}: {
  locale?: Locale;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];
  const locale =
    requestedLocale ?? (isLocale(pathLocale) ? pathLocale : DEFAULT_LOCALE);
  const value = useMemo(
    () => ({ locale, content: messages[locale] }),
    [locale]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function interpolate(
  template: string,
  variables: Record<string, string>
) {
  return Object.entries(variables).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, value),
    template
  );
}
