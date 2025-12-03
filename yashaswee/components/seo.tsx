"use client";

import Head from "next/head";
import { usePathname } from "next/navigation";

import { config } from "@/lib/config";
import { SITE, EDUCATOR } from "@/features/constants";
import type { PageMetadata } from "@/types";

interface SEOProps {
  metadata?: PageMetadata;
  noIndex?: boolean;
}

export function SEO({ metadata, noIndex = false }: SEOProps) {
  const pathname = usePathname();
  const currentUrl = `${config.baseURL}${pathname}`;

  const title = metadata?.title || SITE.name;
  const description = metadata?.description || SITE.description;
  const image =
    metadata?.image ||
    `${config.baseURL}/api/og/generate?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;
  const keywords = metadata?.keywords || config.seo.keywords;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: EDUCATOR.fullName,
    givenName: EDUCATOR.firstName,
    familyName: EDUCATOR.lastName,
    email: EDUCATOR.email,
    telephone: EDUCATOR.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: EDUCATOR.address,
      addressLocality: EDUCATOR.city,
      addressRegion: EDUCATOR.state,
      postalCode: EDUCATOR.zip,
      addressCountry: EDUCATOR.country,
    },
    jobTitle: EDUCATOR.designation,
    worksFor: {
      "@type": "Organization",
      name: EDUCATOR.university,
    },
    description: EDUCATOR.bio,
    url: currentUrl,
    image: `${config.baseURL}/${EDUCATOR.image}`,
    sameAs: EDUCATOR.socialLinks.map((link) => link.href),
  };

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content={EDUCATOR.fullName} />
      <meta
        name="robots"
        content={noIndex ? "noindex,nofollow" : "index,follow"}
      />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@yashaswee" />
      <meta name="twitter:site" content="@yashaswee" />

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#667eea" />
      <meta name="msapplication-TileColor" content="#667eea" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content={SITE.name} />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link rel="preconnect" href="https://res.cloudinary.com" />
      <link rel="preconnect" href="https://deifkwefumgah.cloudfront.net" />

      {/* DNS Prefetch */}
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />
    </Head>
  );
}

export default SEO;
