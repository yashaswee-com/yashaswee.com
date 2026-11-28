/**
 * Audio Hooks
 *
 * React hooks for easy audio integration in components
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { getAudioManager, PlayOptions } from "@/lib/audio-manager";
import { AUDIO_SOUNDS } from "@/features/audio";

export interface UseAudioOptions extends PlayOptions {
  autoPlay?: boolean;
  trigger?: "mount" | "unmount" | "click" | "hover" | "focus" | "blur";
  dependencies?: unknown[];
}

/**
 * Hook for playing a single sound
 */
export function useAudio(
  soundKey: keyof typeof AUDIO_SOUNDS,
  options: UseAudioOptions = {}
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const optionsRef = useRef(options);

  // Keep options ref updated
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const play = useCallback(
    async (customOptions?: PlayOptions) => {
      try {
        setError(null);
        setIsPlaying(true);

        const audio = await getAudioManager().play(soundKey, {
          ...optionsRef.current,
          ...customOptions,
          onStart: () => {
            setIsPlaying(true);
            optionsRef.current.onStart?.();
          },
          onEnd: () => {
            setIsPlaying(false);
            optionsRef.current.onEnd?.();
          },
          onError: (err) => {
            setError(err);
            setIsPlaying(false);
            optionsRef.current.onError?.(err);
          },
        });

        audioRef.current = audio;
        return audio;
      } catch (err) {
        const error = err as Error;
        setError(error);
        setIsPlaying(false);
        optionsRef.current.onError?.(error);
        return null;
      }
    },
    [soundKey]
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  }, []);

  // Auto-play on mount/unmount
  useEffect(() => {
    let cancelled = false;
    if (options.autoPlay && options.trigger === "mount") {
      queueMicrotask(() => {
        if (!cancelled) {
          void play();
        }
      });
    }

    return () => {
      cancelled = true;
      if (options.trigger === "unmount") {
        void getAudioManager().play(soundKey, optionsRef.current);
      }
      stop();
    };
  }, [play, stop, options.autoPlay, options.trigger, soundKey]);

  // Dependencies trigger
  useEffect(() => {
    if (options.dependencies && options.dependencies.length > 0) {
      queueMicrotask(() => void play());
    }
  }, [options.dependencies, play]);

  return {
    play,
    stop,
    isPlaying,
    error,
  };
}

/**
 * Hook for playing sounds on user interactions
 */
export function useAudioInteraction(
  soundKey: keyof typeof AUDIO_SOUNDS,
  options: UseAudioOptions = {}
) {
  const { play, stop, isPlaying, error } = useAudio(soundKey, options);

  const playOnClick = useCallback(
    (e?: React.MouseEvent) => {
      e?.preventDefault();
      play();
    },
    [play]
  );

  const playOnHover = useCallback(() => {
    play();
  }, [play]);

  const playOnFocus = useCallback(() => {
    play();
  }, [play]);

  const playOnBlur = useCallback(() => {
    play();
  }, [play]);

  return {
    play,
    stop,
    isPlaying,
    error,
    playOnClick,
    playOnHover,
    playOnFocus,
    playOnBlur,
  };
}

/**
 * Hook for managing multiple sounds
 */
export function useAudioManager() {
  const [masterVolume, setMasterVolume] = useState(
    getAudioManager().getMasterVolume()
  );
  const [isEnabled, setIsEnabled] = useState(
    getAudioManager().isAudioEnabled()
  );
  const [hasUserInteracted, setHasUserInteracted] = useState(
    getAudioManager().hasUserInteracted()
  );

  const updateMasterVolume = useCallback((volume: number) => {
    getAudioManager().setMasterVolume(volume);
    setMasterVolume(volume);
  }, []);

  const toggleEnabled = useCallback(() => {
    const newEnabled = !isEnabled;
    getAudioManager().setEnabled(newEnabled);
    setIsEnabled(newEnabled);
  }, [isEnabled]);

  const playSound = useCallback(
    async (soundKey: keyof typeof AUDIO_SOUNDS, options?: PlayOptions) => {
      return await getAudioManager().play(soundKey, options);
    },
    []
  );

  const stopAll = useCallback(() => {
    getAudioManager().stop();
  }, []);

  const stopSound = useCallback((soundKey: keyof typeof AUDIO_SOUNDS) => {
    getAudioManager().stop(soundKey);
  }, []);

  // Listen for user interaction
  useEffect(() => {
    const checkInteraction = () => {
      setHasUserInteracted(getAudioManager().hasUserInteracted());
    };

    document.addEventListener("click", checkInteraction);
    document.addEventListener("keydown", checkInteraction);
    document.addEventListener("touchstart", checkInteraction);

    return () => {
      document.removeEventListener("click", checkInteraction);
      document.removeEventListener("keydown", checkInteraction);
      document.removeEventListener("touchstart", checkInteraction);
    };
  }, []);

  return {
    masterVolume,
    isEnabled,
    hasUserInteracted,
    updateMasterVolume,
    toggleEnabled,
    playSound,
    stopAll,
    stopSound,
  };
}

/**
 * Hook for playing sounds on scroll
 */
export function useScrollAudio(
  soundKey: keyof typeof AUDIO_SOUNDS,
  options: UseAudioOptions & { threshold?: number; debounceMs?: number } = {}
) {
  const { play } = useAudio(soundKey, options);
  const [isScrolling, setIsScrolling] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const { threshold = 100, debounceMs = 50 } = options;

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = Math.abs(currentScrollY - lastScrollY);

      if (scrollDelta > threshold) {
        setIsScrolling(true);
        play();

        // Clear existing timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        // Set timeout to stop scrolling state
        timeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, debounceMs);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [play, threshold, debounceMs]);

  return { isScrolling };
}

/**
 * Hook for playing sounds on component visibility
 */
export function useVisibilityAudio(
  soundKey: keyof typeof AUDIO_SOUNDS,
  options: UseAudioOptions & { threshold?: number } = {}
) {
  const { play } = useAudio(soundKey, options);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const { threshold = 0.1 } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);

        if (visible && options.trigger === "mount") {
          play();
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [play, threshold, options.trigger]);

  return { elementRef, isVisible };
}
