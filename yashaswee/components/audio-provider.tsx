/**
 * Audio Provider
 *
 * React context provider for global audio management
 */

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

import { getAudioManager } from "@/lib/audio-manager";
import { AUDIO_SOUNDS } from "@/features/audio";

interface AudioContextType {
  masterVolume: number;
  isEnabled: boolean;
  hasUserInteracted: boolean;
  updateMasterVolume: (volume: number) => void;
  toggleEnabled: () => void;
  playSound: (
    soundKey: keyof typeof AUDIO_SOUNDS,
    options?: Record<string, unknown>
  ) => Promise<HTMLAudioElement | null>;
  stopAll: () => void;
  stopSound: (soundKey: keyof typeof AUDIO_SOUNDS) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

interface AudioProviderProps {
  children: React.ReactNode;
  initialVolume?: number;
  initialEnabled?: boolean;
}

export function AudioProvider({
  children,
  initialVolume = 0.7,
  initialEnabled = true,
}: AudioProviderProps) {
  const [masterVolume, setMasterVolume] = useState(initialVolume);
  const [isEnabled, setIsEnabled] = useState(initialEnabled);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  // Initialize audio manager
  useEffect(() => {
    getAudioManager().setMasterVolume(initialVolume);
    getAudioManager().setEnabled(initialEnabled);

    // Pre-warm audio system for better first-click performance
    if (typeof window !== "undefined") {
      // Preload all audio files for immediate playback
      const prepareAudio = async () => {
        try {
          await getAudioManager().preloadAllAudio();
          console.log("[AudioProvider] Audio system preloaded successfully");
        } catch (error) {
          console.log("[AudioProvider] Failed to preload audio system:", error);
        }
      };

      // Start preloading immediately
      prepareAudio();

      return () => {
        // Cleanup if needed
      };
    }
  }, [initialVolume, initialEnabled]);

  // Listen for user interaction
  useEffect(() => {
    // Only add event listeners in browser environment
    if (typeof document === "undefined") return;

    const checkInteraction = () => {
      setHasUserInteracted(getAudioManager().hasUserInteracted());
    };

    const events = ["click", "keydown", "touchstart"];
    events.forEach((event) => {
      document.addEventListener(event, checkInteraction, { once: true });
    });

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, checkInteraction);
      });
    };
  }, []);

  const updateMasterVolume = (volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    setMasterVolume(clampedVolume);
    getAudioManager().setMasterVolume(clampedVolume);
  };

  const toggleEnabled = () => {
    const newEnabled = !isEnabled;
    setIsEnabled(newEnabled);
    getAudioManager().setEnabled(newEnabled);
  };

  const playSound = async (
    soundKey: keyof typeof AUDIO_SOUNDS,
    options?: Record<string, unknown>
  ) => {
    return await getAudioManager().play(soundKey, options);
  };

  const stopAll = () => {
    getAudioManager().stop();
  };

  const stopSound = (soundKey: keyof typeof AUDIO_SOUNDS) => {
    getAudioManager().stop(soundKey);
  };

  const value: AudioContextType = {
    masterVolume,
    isEnabled,
    hasUserInteracted,
    updateMasterVolume,
    toggleEnabled,
    playSound,
    stopAll,
    stopSound,
  };

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useAudioContext() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudioContext must be used within an AudioProvider");
  }
  return context;
}

/**
 * Audio Controls Component
 * Simple UI for controlling audio settings
 */
export function AudioControls() {
  const { masterVolume, isEnabled, updateMasterVolume, toggleEnabled } =
    useAudioContext();

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-background/80 backdrop-blur-sm border rounded-lg p-4 shadow-lg">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleEnabled}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            isEnabled
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-gray-500 text-white hover:bg-gray-600"
          }`}
          aria-label={isEnabled ? "Disable audio" : "Enable audio"}
          title={isEnabled ? "Disable audio" : "Enable audio"}
        >
          {isEnabled ? "🔊" : "🔇"}
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Volume:</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={masterVolume}
            onChange={(e) => updateMasterVolume(parseFloat(e.target.value))}
            className="w-20"
            disabled={!isEnabled}
          />
          <span className="text-xs text-muted-foreground w-8">
            {Math.round(masterVolume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
