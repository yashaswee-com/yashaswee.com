"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "@/components/icons";

import { cn } from "@/lib/utils";
import { CldImageWrapper } from "@/components/ui/cld-image";

type AnimationStyle =
  | "from-bottom"
  | "from-center"
  | "from-top"
  | "from-left"
  | "from-right"
  | "fade"
  | "top-in-bottom-out"
  | "left-in-right-out";

interface HeroVideoProps {
  animationStyle?: AnimationStyle;
  videoSrc: string;
  thumbnailSrc: string;
  thumbnailAlt?: string;
  className?: string;
  fullScreen?: boolean;
  closeButtonPosition?: "inside" | "outside";
  onVideoStateChange?: (isPlaying: boolean) => void;
}

const animationVariants = {
  "from-bottom": {
    initial: { y: "100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "100%", opacity: 0 },
  },
  "from-center": {
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.5, opacity: 0 },
  },
  "from-top": {
    initial: { y: "-100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "-100%", opacity: 0 },
  },
  "from-left": {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  },
  "from-right": {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  "top-in-bottom-out": {
    initial: { y: "-100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "100%", opacity: 0 },
  },
  "left-in-right-out": {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  },
};

export default function HeroVideoDialog({
  animationStyle = "from-center",
  videoSrc,
  thumbnailSrc,
  thumbnailAlt = "Video thumbnail",
  className,
  fullScreen = false,
  closeButtonPosition = "outside",
  onVideoStateChange,
}: HeroVideoProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const selectedAnimation = animationVariants[animationStyle];

  // Handle video state changes
  const handleVideoStateChange = (playing: boolean) => {
    setIsVideoPlaying(playing);
    onVideoStateChange?.(playing);
  };

  // Handle video open/close
  const handleVideoOpen = () => {
    setIsVideoOpen(true);
    handleVideoStateChange(true);
  };

  const handleVideoClose = () => {
    setIsVideoOpen(false);
    handleVideoStateChange(false);
  };

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-label="Play video"
        className="group relative cursor-pointer border-0 bg-transparent p-0"
        onClick={handleVideoOpen}
      >
        <CldImageWrapper
          src={thumbnailSrc}
          alt={thumbnailAlt}
          width={800}
          height={450}
          className="w-full rounded-md border shadow-lg transition-all duration-200 ease-out group-hover:brightness-[0.8]"
          sizes="(min-width: 768px) 452px, calc(100vw - 48px)"
        />
        <div className="absolute inset-0 flex scale-[0.9] items-center justify-center rounded-2xl transition-all duration-200 ease-out group-hover:scale-100">
          <div className="flex size-28 items-center justify-center rounded-full bg-primary/10 backdrop-blur-md">
            <div
              className={`relative flex size-20 scale-100 items-center justify-center rounded-full bg-gradient-to-b from-primary/30 to-primary shadow-md transition-all duration-200 ease-out group-hover:scale-[1.2]`}
            >
              <Play
                className="size-8 scale-100 fill-white text-white transition-transform duration-200 ease-out group-hover:scale-105"
                style={{
                  filter:
                    "drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))",
                }}
              />
            </div>
          </div>
        </div>
      </button>
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
                handleVideoClose();
              }
            }}
            onClick={handleVideoClose}
            exit={{ opacity: 0 }}
            className={cn(
              "fixed inset-0 z-50 flex items-center justify-center",
              fullScreen
                ? "bg-black/80 backdrop-blur-lg"
                : "bg-black/50 backdrop-blur-md"
            )}
          >
            <motion.div
              {...selectedAnimation}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={cn(
                "relative",
                fullScreen
                  ? "w-screen h-screen max-w-none max-h-none"
                  : "mx-4 aspect-video w-full max-w-4xl md:mx-0"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {closeButtonPosition === "outside" && (
                <motion.button
                  onClick={handleVideoClose}
                  className={cn(
                    "absolute rounded-full bg-neutral-900/50 p-2 text-xl text-white ring-1 backdrop-blur-md dark:bg-neutral-100/50 dark:text-black z-10",
                    fullScreen ? "top-4 right-4" : "-top-16 right-0"
                  )}
                >
                  <X className="size-5" />
                </motion.button>
              )}
              <div
                className={cn(
                  "relative isolate z-[1] size-full overflow-hidden border-2 border-white",
                  fullScreen ? "rounded-none" : "rounded-2xl"
                )}
              >
                <iframe
                  src={videoSrc}
                  title="Hero Video player"
                  className={cn(
                    "size-full",
                    fullScreen ? "rounded-none" : "rounded-2xl"
                  )}
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
                {closeButtonPosition === "inside" && (
                  <motion.button
                    onClick={handleVideoClose}
                    className="absolute top-4 right-4 rounded-full bg-black/50 p-2 text-white backdrop-blur-md hover:bg-black/70 transition-colors z-10"
                  >
                    <X className="size-5" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
