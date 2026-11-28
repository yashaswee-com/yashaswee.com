import { SITE } from "@/features/constants";
import { baseURL } from "@/lib/config";

export const revalidate = 86400;

export function GET() {
  const body = `# ${SITE.name}

> Software engineer portfolio for Yashaswee Kesharwani, featuring full-stack engineering projects, technical achievements, open-source work, professional experience, and contact information.

- [Canonical site](${baseURL}/): Personal portfolio and professional overview.
- [Hindi](${baseURL}/hi): Hindi version of the portfolio.
- [Spanish](${baseURL}/es): Spanish version of the portfolio.

## Primary sections

- [Projects](${baseURL}/#projects): Selected applications and open-source work.
- [Engineering achievements](${baseURL}/#achievements): Competition wins and professional milestones.
- [Technical highlights](${baseURL}/#highlights): Notable technical work and outcomes.
- [Technology stack](${baseURL}/#technology): Languages, frameworks, and platforms.
- [Career timeline](${baseURL}/#timeline): Education and career history.
- [Certifications](${baseURL}/#certifications): Professional and technical certifications.
- [Contact](${baseURL}/#contact): Contact and professional profile links.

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
