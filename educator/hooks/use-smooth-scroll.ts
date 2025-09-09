"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let mounted = true;

    const initSmoothScroll = async () => {
      if (!mounted || lenisRef.current || typeof window === "undefined") return;

      try {
        const Lenis = (await import("lenis")).default;
        lenisRef.current = new Lenis({
          duration: 1.8,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          syncTouch: true,
          touchMultiplier: 2,
          infinite: false,
          lerp: 0.08,
          wheelMultiplier: 1.2,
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
    scrollTo: (
      target: string | number | HTMLElement,
      options?: Parameters<Lenis["scrollTo"]>[1]
    ) => {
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
