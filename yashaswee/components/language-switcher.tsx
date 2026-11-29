"use client";

import { usePathname, useRouter } from "next/navigation";

import { Locale } from "@/lib/enums";
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  localePath,
} from "@/lib/i18n/config";
import { useLocale } from "@/components/providers/locale-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { locale, content } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const firstSegment = pathname.split("/")[1];
  const pathWithoutLocale = SUPPORTED_LOCALES.includes(firstSegment as Locale)
    ? pathname.split("/").slice(2).join("/")
    : pathname.replace(/^\/+/, "");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label={`${locale.toUpperCase()} — ${content.language}: ${LOCALE_LABELS[locale]}`}
          className="size-10"
        >
          {locale.toUpperCase()}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(value) =>
            router.push(localePath(value as Locale, pathWithoutLocale))
          }
        >
          {SUPPORTED_LOCALES.map((supportedLocale) => (
            <DropdownMenuRadioItem
              key={supportedLocale}
              value={supportedLocale}
            >
              {LOCALE_LABELS[supportedLocale]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
