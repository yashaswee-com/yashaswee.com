import { NextRequest, NextResponse } from "next/server";
import * as cookie from "cookie";

import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = cookie.parse(cookieHeader);

  if (
    verifySessionToken(
      cookies[SESSION_COOKIE],
      process.env.PAGE_ACCESS_PASSWORD
    )
  ) {
    return NextResponse.json({ authenticated: true }, { status: 200 });
  } else {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
