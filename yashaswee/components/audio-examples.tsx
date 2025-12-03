/**
 * Audio Examples
 *
 * Example components demonstrating different ways to use the audio system
 */

"use client";

import { useEffect, useState } from "react";

import {
  useAudio,
  useAudioInteraction,
  useScrollAudio,
  useVisibilityAudio,
} from "@/hooks/use-audio";
import { useAudioContext } from "@/components/audio-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/**
 * Example: Button with click sound
 */
export function AudioButton({
  children,
  soundKey = "BUTTON_CLICK",
  ...props
}: React.ComponentProps<typeof Button> & {
  soundKey?: keyof typeof import("@/features/audio").AUDIO_SOUNDS;
}) {
  const { playOnClick } = useAudioInteraction(soundKey, {
    volume: 0.5,
  });

  return (
    <Button onClick={playOnClick} {...props}>
      {children}
    </Button>
  );
}

/**
 * Example: Hover sound on interactive elements
 */
export function AudioHoverCard({
  children,
  soundKey = "HOVER",
  ...props
}: React.ComponentProps<typeof Card> & {
  soundKey?: keyof typeof import("@/features/audio").AUDIO_SOUNDS;
}) {
  const { playOnHover } = useAudioInteraction(soundKey, {
    volume: 0.3,
  });

  return (
    <Card onMouseEnter={playOnHover} {...props}>
      {children}
    </Card>
  );
}

/**
 * Example: Component that plays sound when it becomes visible
 */
export function AudioVisibleSection({
  children,
  soundKey = "SUCCESS",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  soundKey?: keyof typeof import("@/features/audio").AUDIO_SOUNDS;
}) {
  const { elementRef, isVisible } = useVisibilityAudio(soundKey, {
    trigger: "mount",
    volume: 0.4,
  });

  return (
    <div ref={elementRef} {...props}>
      {children}
      {isVisible && (
        <span className="text-green-500 text-sm">🔊 Sound played!</span>
      )}
    </div>
  );
}

/**
 * Example: Scroll-triggered audio
 */
export function AudioScrollSection({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { isScrolling } = useScrollAudio("SCROLL", {
    threshold: 50,
    debounceMs: 100,
    volume: 0.2,
  });

  return (
    <div
      className={`transition-opacity duration-200 ${isScrolling ? "opacity-90" : "opacity-100"}`}
      {...props}
    >
      {children}
      {isScrolling && (
        <span className="text-blue-500 text-sm">
          [AUDIO] Scroll sound playing...
        </span>
      )}
    </div>
  );
}

/**
 * Example: Audio controls and testing
 */
export function AudioTestPanel() {
  const {
    playSound,
    stopAll,
    masterVolume,
    isEnabled,
    updateMasterVolume,
    toggleEnabled,
  } = useAudioContext();

  const testSounds = [
    { key: "PAGE_TURN", label: "Page Turn" },
    { key: "BUTTON_CLICK", label: "Button Click" },
    { key: "HOVER", label: "Hover" },
    { key: "SUCCESS", label: "Success" },
    { key: "ERROR", label: "Error" },
    { key: "NOTIFICATION", label: "Notification" },
    { key: "TYPING", label: "Typing" },
  ] as const;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Audio Test Panel</CardTitle>
        <CardDescription>
          Test different sounds and audio settings
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Master Controls */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Audio Enabled</span>
            <Button
              variant={isEnabled ? "default" : "outline"}
              size="sm"
              onClick={toggleEnabled}
            >
              {isEnabled ? "🔊 On" : "🔇 Off"}
            </Button>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">
              Master Volume: {Math.round(masterVolume * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={masterVolume}
              onChange={(e) => updateMasterVolume(parseFloat(e.target.value))}
              className="w-full"
              disabled={!isEnabled}
            />
          </div>
        </div>

        {/* Sound Tests */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Test Sounds</h4>
          <div className="grid grid-cols-2 gap-2">
            {testSounds.map(({ key, label }) => (
              <Button
                key={key}
                variant="outline"
                size="sm"
                onClick={() =>
                  playSound(
                    key as keyof typeof import("@/features/audio").AUDIO_SOUNDS,
                    { volume: 0.6 }
                  )
                }
                disabled={!isEnabled}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Stop All */}
        <Button
          variant="destructive"
          size="sm"
          onClick={stopAll}
          className="w-full"
        >
          Stop All Sounds
        </Button>
      </CardContent>
    </Card>
  );
}

/**
 * Example: Typing animation with sound
 */
export function AudioTypingText({
  text,
  speed = 100,
  soundKey = "TYPING",
  ...props
}: {
  text: string;
  speed?: number;
  soundKey?: keyof typeof import("@/features/audio").AUDIO_SOUNDS;
  [key: string]: unknown;
}) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { play } = useAudio(soundKey, { volume: 0.3 });

  useEffect(() => {
    if (!text) return;

    setIsTyping(true);
    setDisplayText("");
    let index = 0;

    const typeInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        play(); // Play typing sound for each character
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, speed);

    return () => clearInterval(typeInterval);
  }, [text, speed, play]);

  return (
    <span {...props}>
      {displayText}
      {isTyping && <span className="animate-pulse">|</span>}
    </span>
  );
}
