import { NextResponse, type NextRequest } from "next/server";

import { Locale } from "@/lib/enums";
import { isLocale } from "@/lib/i18n/config";

export function proxy(request: NextRequest) {
  const localeSegment = request.nextUrl.pathname.split("/")[1];
  const locale =
    localeSegment && isLocale(localeSegment) ? localeSegment : Locale.English;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", locale);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|monitoring).*)"],
};
