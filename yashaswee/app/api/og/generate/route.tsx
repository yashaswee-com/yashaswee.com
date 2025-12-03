import { ImageResponse } from "next/og";

import { EDUCATOR, SITE } from "@/features/constants";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") || SITE.name;
  const description = url.searchParams.get("description") || SITE.description;

  async function loadGoogleFont(font: string) {
    const url = `https://fonts.googleapis.com/css2?family=${font}`;
    const css = await (await fetch(url)).text();
    const resource = css.match(
      /src: url\((.+)\) format\('(opentype|truetype)'\)/
    );

    if (resource) {
      const response = await fetch(resource[1]);
      if (response.status == 200) {
        return await response.arrayBuffer();
      }
    }

    throw new Error("failed to load font data");
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "4rem",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          position: "relative",
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "3rem",
            fontStyle: "normal",
            color: "white",
            zIndex: 1,
          }}
        >
          <span
            style={{
              padding: "1rem",
              fontSize: "4.5rem",
              lineHeight: "5.5rem",
              letterSpacing: "-0.02em",
              whiteSpace: "wrap",
              textWrap: "balance",
              overflow: "hidden",
              fontWeight: "700",
            }}
          >
            {title}
          </span>

          {description && (
            <span
              style={{
                fontSize: "1.8rem",
                lineHeight: "2.2rem",
                whiteSpace: "wrap",
                textWrap: "balance",
                opacity: "0.9",
                fontWeight: "400",
              }}
            >
              {description}
            </span>
          )}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            <div
              style={{
                width: "8rem",
                height: "8rem",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                fontWeight: "bold",
              }}
            >
              {EDUCATOR.firstName.charAt(0)}
              {EDUCATOR.lastName.charAt(0)}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  fontSize: "2.2rem",
                  lineHeight: "2.2rem",
                  whiteSpace: "pre-wrap",
                  textWrap: "balance",
                  fontWeight: "600",
                }}
              >
                {EDUCATOR.fullName}
              </span>
              <span
                style={{
                  fontSize: "1.4rem",
                  lineHeight: "1.4rem",
                  whiteSpace: "pre-wrap",
                  textWrap: "balance",
                  opacity: "0.8",
                  fontWeight: "400",
                }}
              >
                {EDUCATOR.designation} • {EDUCATOR.department}
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: await loadGoogleFont("Inter:wght@400;600;700"),
          style: "normal",
        },
      ],
    }
  );
}
