"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

interface ConfettiProps {
  trigger: boolean;
  onComplete?: () => void;
}

export function Confetti({ trigger, onComplete }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (trigger) {
      // Create confetti effect
      const duration = 3000; // 3 seconds
      const animationEnd = Date.now() + duration;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          onComplete?.();
          return;
        }

        const particleCount = 50 * (timeLeft / duration);

        // Create confetti from left side
        confetti({
          particleCount: Math.floor(particleCount * 0.25),
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: [
            "#ff6b6b",
            "#4ecdc4",
            "#45b7d1",
            "#96ceb4",
            "#feca57",
            "#ff9ff3",
          ],
        });

        // Create confetti from right side
        confetti({
          particleCount: Math.floor(particleCount * 0.25),
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: [
            "#ff6b6b",
            "#4ecdc4",
            "#45b7d1",
            "#96ceb4",
            "#feca57",
            "#ff9ff3",
          ],
        });

        // Create confetti from center
        confetti({
          particleCount: Math.floor(particleCount * 0.5),
          angle: 90,
          spread: 45,
          origin: { x: 0.5 },
          colors: [
            "#ff6b6b",
            "#4ecdc4",
            "#45b7d1",
            "#96ceb4",
            "#feca57",
            "#ff9ff3",
          ],
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [trigger, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}

// Hook for easy confetti triggering
export function useConfetti() {
  const [trigger, setTrigger] = useState(false);

  const triggerConfetti = () => {
    setTrigger(true);
    setTimeout(() => setTrigger(false), 100); // Reset trigger after a short delay
  };

  return { trigger, triggerConfetti };
}
