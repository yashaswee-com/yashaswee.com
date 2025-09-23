"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "./button";

interface ScrollToTopProps {
  className?: string;
  threshold?: number;
}

export function ScrollToTop({ className, threshold = 300 }: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const hasScrolledDown = useRef(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > threshold) {
        // Once we've scrolled down past threshold, mark it and show button
        hasScrolledDown.current = true;
        setIsVisible(true);
      } else {
        // Only hide when we're back at the top AND we had previously scrolled down
        if (hasScrolledDown.current) {
          setIsVisible(false);
          hasScrolledDown.current = false; // Reset for next scroll session
        }
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    // Initial check
    toggleVisibility();

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.8 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
          className={cn(
            "fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50",
            className
          )}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button
              onClick={scrollToTop}
              size="icon"
              className="h-14 w-14 rounded-full bg-primary text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:bg-primary/90 active:scale-95 border-2 border-white/20"
              aria-label="Scroll to top"
            >
              <ChevronUp className="h-6 w-6 text-white" />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
