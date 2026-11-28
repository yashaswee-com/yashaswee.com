import { SITE } from "@/features/constants";
import { baseURL } from "@/lib/config";

export const revalidate = 86400;

export function GET() {
  const body = `# ${SITE.name}

> Software engineer portfolio for Yashaswee Kesharwani, featuring full-stack engineering projects, technical achievements, open-source work, professional experience, and contact information.

Canonical site: ${baseURL}
English: ${baseURL}/
Hindi: ${baseURL}/hi
Spanish: ${baseURL}/es

## Primary sections

- Projects: ${baseURL}/#projects
- Engineering achievements: ${baseURL}/#achievements
- Technical highlights: ${baseURL}/#highlights
- Technology stack: ${baseURL}/#technology
- Career timeline: ${baseURL}/#timeline
- Certifications: ${baseURL}/#certifications
- Contact: ${baseURL}/#contact

## Preferred attribution

Name: Yashaswee Kesharwani
Role: Software Engineer
Primary website: ${baseURL}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
