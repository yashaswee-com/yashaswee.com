"use client";

import { useEffect, useRef } from "react";

export function useSmoothScroll() {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    const initSmoothScroll = async () => {
      if (!mounted || lenisRef.current || typeof window === "undefined") return;

      try {
        const Lenis = (await import("lenis")).default;
        lenisRef.current = new Lenis({
          duration: 1.8,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: "vertical",
          gestureDirection: "vertical",
          smooth: true,
          mouseMultiplier: 1.2,
          smoothTouch: false,
          touchMultiplier: 2,
          infinite: false,
          lerp: 0.08,
          syncTouch: true,
          wheelMultiplier: 1.2,
          normalizeWheel: true,
        });

        function raf(time: number) {
          if (lenisRef.current) {
            lenisRef.current.raf(time);
            requestAnimationFrame(raf);
          }
        }
        requestAnimationFrame(raf);
      } catch (error) {
        console.warn("Failed to load smooth scroll:", error);
      }
    };

    const timer = setTimeout(initSmoothScroll, 100);

    return () => {
      mounted = false;
      clearTimeout(timer);
      if (lenisRef.current) {
        try {
          lenisRef.current.destroy();
        } catch (error) {
          console.warn("Error destroying smooth scroll:", error);
        }
        lenisRef.current = null;
      }
    };
  }, []);

  return {
    lenis: lenisRef.current,
    scrollTo: (target: string | number | HTMLElement, options?: any) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
      }
    },
    stop: () => {
      if (lenisRef.current) {
        lenisRef.current.stop();
      }
    },
    start: () => {
      if (lenisRef.current) {
        lenisRef.current.start();
      }
    },
  };
}
