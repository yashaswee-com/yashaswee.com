export const isProductionDeployment =
  process.env.NODE_ENV === "production" &&
  !["development", "preview"].includes(process.env.VERCEL_ENV ?? "");

export const routes = {
  "/": true,
  "/en": true,
  "/hi": true,
  "/es": true,
  "/about": true,
  "/contact": true,
  "/admin": true,
} as const;

export const protectedRoutes = {
  "/admin": true,
} as const;

export const display = {
  location: true,
  time: true,
  themeSwitcher: true,
  scrollProgress: true,
  smoothCursor: true,
} as const;

export const theme = {
  defaultTheme: "system" as const,
  enableSystem: true,
  disableTransitionOnChange: true,
} as const;

export const performance = {
  enableTurbopack: true,
  imageOptimization: {
    qualities: [25, 50, 75, 85, 90, 95, 100],
    formats: ["image/webp", "image/avif"],
  },
} as const;

export const analytics = {
  googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
} as const;

export const content = {
  enableRSS: true,
  enableSitemap: true,
  enableRobots: true,
  enableOGImages: true,
} as const;
