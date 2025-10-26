/**
 * Audio Button Component
 *
 * A button component with built-in click sound functionality
 */

"use client";

import React from "react";

import {
  useButtonClickSound,
  UseButtonClickSoundOptions,
} from "@/hooks/use-button-click-sound";

import { RainbowButton } from "../magicui/rainbow-button";

export interface AudioButtonProps
  extends React.ComponentProps<typeof RainbowButton>,
    UseButtonClickSoundOptions {
  enableClickSound?: boolean;
}

/**
 * Button component with built-in click sound
 */
const AudioButtonInner = React.forwardRef<HTMLButtonElement, AudioButtonProps>(
  (
    {
      enableClickSound = true,
      soundKey = "BUTTON_CLICK",
      volume = 0.4,
      enabled = true,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const { handleClick } = useButtonClickSound({
      soundKey,
      volume,
      enabled: enabled && enableClickSound,
    });

    return (
      <RainbowButton ref={ref} onClick={handleClick(onClick)} {...props}>
        {children}
      </RainbowButton>
    );
  }
);

AudioButtonInner.displayName = "AudioButton";

export const AudioButton = React.memo(AudioButtonInner);
