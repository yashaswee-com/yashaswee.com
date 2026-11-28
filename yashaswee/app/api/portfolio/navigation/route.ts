import { NextResponse } from "next/server";

import { getPortfolioNavigation } from "@/lib/portfolio/navigation";

export const revalidate = 300;
export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPortfolioNavigation();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}
