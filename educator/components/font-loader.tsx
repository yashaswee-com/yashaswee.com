"use client";

import { useEffect } from "react";

export function FontLoader() {
  useEffect(() => {
    // Simple font loading detection
    const checkFonts = () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          // Add class when fonts are ready for any smooth transitions
          document.documentElement.classList.add("fonts-loaded");
          return undefined;
        });
      } else {
        // Fallback for older browsers
        setTimeout(() => {
          document.documentElement.classList.add("fonts-loaded");
        }, 1000);
      }
    };

    checkFonts();
  }, []);

  return null; // This component doesn't render anything
}
