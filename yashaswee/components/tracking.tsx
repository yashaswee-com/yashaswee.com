"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type TrackingProps = {
  enabled: boolean;
  gtmId?: string;
  metaPixelId?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

function RouteTracking({
  gtmId,
  metaPixelId,
}: Pick<TrackingProps, "gtmId" | "metaPixelId">) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (gtmId) {
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({
        event: "page_view",
        page_path: pathname,
      });
    }

    if (metaPixelId) {
      window.fbq?.("track", "PageView");
    }
  }, [gtmId, metaPixelId, pathname]);

  return null;
}

export function Tracking({ enabled, gtmId, metaPixelId }: TrackingProps) {
  const validGtmId = gtmId?.match(/^GTM-[A-Z0-9]+$/)?.[0];
  const validMetaPixelId = metaPixelId?.match(/^\d+$/)?.[0];

  if (!enabled || (!validGtmId && !validMetaPixelId)) {
    return null;
  }

  return (
    <>
      {validGtmId && (
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${validGtmId}');
            `,
          }}
        />
      )}
      {validMetaPixelId && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
              (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init','${validMetaPixelId}');
              fbq('track','PageView');
            `,
          }}
        />
      )}
      <RouteTracking gtmId={validGtmId} metaPixelId={validMetaPixelId} />
    </>
  );
}
