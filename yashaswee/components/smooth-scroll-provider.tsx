"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let mounted = true;
    let animationFrame: number | undefined;
    let removeResizeListener: (() => void) | undefined;

    const initSmoothScroll = async () => {
      if (!mounted || lenisRef.current || typeof window === "undefined") return;

      try {
        // Dynamically import Lenis
        const Lenis = (await import("lenis")).default;

        // Initialize Lenis with enhanced smooth scrolling and momentum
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

        // Animation frame loop for smooth scrolling
        const raf = (time: number) => {
          if (lenisRef.current) {
            lenisRef.current.raf(time);
            animationFrame = requestAnimationFrame(raf);
          }
        };
        animationFrame = requestAnimationFrame(raf);

        // Handle window resize
        const handleResize = () => {
          if (lenisRef.current) {
            lenisRef.current.resize();
          }
        };

        window.addEventListener("resize", handleResize);
        removeResizeListener = () => {
          window.removeEventListener("resize", handleResize);
        };

        const scrollToTop = (event: Event) => {
          if (!lenisRef.current) return;
          event.preventDefault();
          lenisRef.current.scrollTo(0, { duration: 1.1 });
        };
        window.addEventListener("portfolio:scroll-to-top", scrollToTop);
        const previousRemoveResizeListener = removeResizeListener;
        removeResizeListener = () => {
          previousRemoveResizeListener();
          window.removeEventListener("portfolio:scroll-to-top", scrollToTop);
        };
      } catch (error) {
        console.warn("Failed to load smooth scroll:", error);
      }
    };

    // Initialize after a small delay to ensure DOM is ready
    const timer = setTimeout(initSmoothScroll, 100);

    return () => {
      mounted = false;
      clearTimeout(timer);
      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }
      removeResizeListener?.();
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

  return <div>{children}</div>;
}
