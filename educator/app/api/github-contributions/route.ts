import { NextRequest } from "next/server";

import { fetchDataForAllYears } from "@/lib/github/fetch";

export const revalidate = 3600; // cache for 1 hour on the edge/CDN

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username");
  const format = (searchParams.get("format") as "flat" | "nested") || "flat";

  if (!username) {
    return new Response(JSON.stringify({ error: "username is required" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  try {
    const data = await fetchDataForAllYears(username, format);
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "cache-control": "s-maxage=3600, stale-while-revalidate",
      },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "failed to fetch" }), {
      status: 500,
      headers: { "content-type": "application/json" },
    });
  }
}
