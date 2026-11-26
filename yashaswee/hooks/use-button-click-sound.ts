/**
 * Button Click Sound Hook
 *
 * A simple hook that provides button click sound functionality
 * using the existing audio system.
 */

import { useCallback } from "react";

import type { AUDIO_SOUNDS } from "@/features/audio";

import { useAudioInteraction } from "./use-audio";

export interface UseButtonClickSoundOptions {
  soundKey?: keyof typeof AUDIO_SOUNDS;
  volume?: number;
  enabled?: boolean;
}

/**
 * Hook for adding click sounds to buttons
 */
export function useButtonClickSound(options: UseButtonClickSoundOptions = {}) {
  const { soundKey = "BUTTON_CLICK", volume = 0.4, enabled = true } = options;

  const { playOnClick } = useAudioInteraction(soundKey, {
    volume,
  });

  const handleClick = useCallback(
    (originalOnClick?: React.MouseEventHandler<HTMLButtonElement>) => {
      return (event: React.MouseEvent<HTMLButtonElement>) => {
        // Play sound if enabled
        if (enabled) {
          playOnClick();
        }

        // Call original onClick if provided
        originalOnClick?.(event);
      };
    },
    [playOnClick, enabled]
  );

  return {
    handleClick,
    playClickSound: playOnClick,
  };
}
