/**
 * Portfolio Wrapper
 *
 * Wrapper component that plays page-turn sound when portfolio components are mounted
 */

"use client";

import { useEffect } from "react";

import { useAudio } from "@/hooks/use-audio";

interface PortfolioWrapperProps {
  children: React.ReactNode;
  delay?: number;
}

export function PortfolioWrapper({
  children,
  delay = 500,
}: PortfolioWrapperProps) {
  const { play } = useAudio("PAGE_TURN", {
    autoPlay: true,
    trigger: "mount",
    delay,
    volume: 0.6,
    onStart: () => {
      console.log("[AUDIO] Playing page-turn sound for portfolio mount");
    },
    onEnd: () => {
      console.log("[AUDIO] Page-turn sound completed");
    },
    onError: (error) => {
      console.warn("[AUDIO] Failed to play page-turn sound:", error);
    },
  });

  // Also play on component mount with a slight delay
  useEffect(() => {
    const timer = setTimeout(() => {
      play();
    }, delay);

    return () => clearTimeout(timer);
  }, [play, delay]);

  return <>{children}</>;
}
