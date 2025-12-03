import { NextResponse } from "next/server";

import { SITE, EDUCATOR } from "@/features/constants";

export async function GET() {
  // For now, we'll create a basic RSS feed for the portfolio
  // In the future, this can be extended to include blog posts, projects, etc.

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE.url}</link>
    <description>${SITE.description}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.url}/api/rss" rel="self" type="application/rss+xml" />
    <managingEditor>${EDUCATOR.email} (${EDUCATOR.fullName})</managingEditor>
    <webMaster>${EDUCATOR.email} (${EDUCATOR.fullName})</webMaster>
    <image>
      <url>${SITE.url}/${SITE.image}</url>
      <title>${SITE.name}</title>
      <link>${SITE.url}</link>
    </image>
    <item>
      <title>Welcome to ${EDUCATOR.fullName}'s Portfolio</title>
      <link>${SITE.url}</link>
      <guid>${SITE.url}</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <description><![CDATA[${EDUCATOR.bio}]]></description>
      <author>${EDUCATOR.email} (${EDUCATOR.fullName})</author>
    </item>
    <item>
      <title>About ${EDUCATOR.fullName}</title>
      <link>${SITE.url}/about</link>
      <guid>${SITE.url}/about</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <description><![CDATA[Learn more about ${EDUCATOR.fullName}, a ${EDUCATOR.designation} in ${EDUCATOR.department} at ${EDUCATOR.university}.]]></description>
      <author>${EDUCATOR.email} (${EDUCATOR.fullName})</author>
    </item>
    <item>
      <title>Contact ${EDUCATOR.fullName}</title>
      <link>${SITE.url}/contact</link>
      <guid>${SITE.url}/contact</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <description><![CDATA[Get in touch with ${EDUCATOR.fullName} for opportunities, collaborations, or just to say hello.]]></description>
      <author>${EDUCATOR.email} (${EDUCATOR.fullName})</author>
    </item>
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
