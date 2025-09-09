"use client";

import { useEffect, useRef } from "react";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    const initSmoothScroll = async () => {
      if (!mounted || lenisRef.current || typeof window === "undefined") return;

      try {
        // Dynamically import Lenis
        const Lenis = (await import("lenis")).default;

        // Initialize Lenis with enhanced smooth scrolling and momentum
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

        // Animation frame loop for smooth scrolling
        function raf(time: number) {
          if (lenisRef.current) {
            lenisRef.current.raf(time);
            requestAnimationFrame(raf);
          }
        }
        requestAnimationFrame(raf);

        // Handle window resize
        const handleResize = () => {
          if (lenisRef.current) {
            lenisRef.current.resize();
          }
        };

        window.addEventListener("resize", handleResize);

        return () => {
          window.removeEventListener("resize", handleResize);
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
