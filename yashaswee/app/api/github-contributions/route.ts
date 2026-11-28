import { NextRequest } from "next/server";

import { fetchDataForAllYears } from "@/lib/github/fetch";

export const revalidate = 3600;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username");
  const requestedFormat = searchParams.get("format");
  const format = requestedFormat === "nested" ? "nested" : "flat";

  if (!username) {
    return new Response(JSON.stringify({ error: "username is required" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(username)) {
    return Response.json({ error: "username is invalid" }, { status: 400 });
  }
  if (
    requestedFormat &&
    requestedFormat !== "flat" &&
    requestedFormat !== "nested"
  ) {
    return Response.json(
      { error: "format must be flat or nested" },
      { status: 400 }
    );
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
