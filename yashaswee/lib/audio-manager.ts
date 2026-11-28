/**
 * Audio Manager
 *
 * A comprehensive audio management system with proper error handling,
 * lifecycle management, and browser compatibility.
 */

import {
  AUDIO_SOUNDS,
  AudioConfig,
  type AudioSoundKey,
  DEFAULT_AUDIO_SETTINGS,
} from "@/features/audio";
import { createLogger } from "@/lib/logger";

const logger = createLogger({ module: "lib/audio-manager" });

export interface AudioManagerOptions {
  masterVolume?: number;
  enabled?: boolean;
  respectUserPreferences?: boolean;
  debug?: boolean;
}

export interface PlayOptions {
  volume?: number;
  loop?: boolean;
  delay?: number;
  fadeIn?: number;
  fadeOut?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: Error) => void;
}

export interface AudioService {
  play(
    soundKey: AudioSoundKey,
    options?: PlayOptions
  ): Promise<HTMLAudioElement | null>;
  stop(soundKey?: string): void;
  setMasterVolume(volume: number): void;
  setEnabled(enabled: boolean): void;
  getMasterVolume(): number;
  isAudioEnabled(): boolean;
  hasUserInteracted(): boolean;
  preloadAllAudio(): Promise<void>;
  forceUnlockAudio(): Promise<boolean>;
  isAudioReady(): boolean;
  destroy(): void;
  subscribe(listener: (state: AudioStateSnapshot) => void): () => void;
}

export interface AudioStateSnapshot {
  masterVolume: number;
  isEnabled: boolean;
  hasUserInteracted: boolean;
}

export class AudioManager implements AudioService {
  private audioCache = new Map<string, HTMLAudioElement>();
  private activeAudio = new Set<HTMLAudioElement>();
  private listeners = new Set<(state: AudioStateSnapshot) => void>();
  private isEnabled: boolean;
  private masterVolume: number;
  private respectUserPreferences: boolean;
  private debug: boolean;
  private userInteracted: boolean = false;
  private audioContext: AudioContext | null = null;

  constructor(options: AudioManagerOptions = {}) {
    this.isEnabled = options.enabled ?? DEFAULT_AUDIO_SETTINGS.enabled;
    this.masterVolume =
      options.masterVolume ?? DEFAULT_AUDIO_SETTINGS.masterVolume;
    this.respectUserPreferences =
      options.respectUserPreferences ??
      DEFAULT_AUDIO_SETTINGS.respectUserPreferences;
    this.debug = options.debug ?? false;

    this.initializeAudioContext();
    this.setupUserInteractionListener();
    this.preloadAudio();
    this.attemptAudioUnlock();
  }

  private initializeAudioContext(): void {
    // Check if we're in a browser environment
    if (typeof window === "undefined") {
      this.log("AudioContext not available in SSR environment");
      return;
    }

    try {
      // Create AudioContext for better audio control
      this.audioContext = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext)();

      // Resume AudioContext if it's suspended (common in modern browsers)
      if (this.audioContext.state === "suspended") {
        this.log("AudioContext is suspended, will resume on user interaction");
      }
    } catch (error) {
      this.log("Failed to initialize AudioContext:", error);
    }
  }

  private setupUserInteractionListener(): void {
    if (!this.respectUserPreferences) return;

    if (typeof document === "undefined") return;

    const enableAudio = async () => {
      this.userInteracted = true;

      // Resume AudioContext if suspended
      if (this.audioContext?.state === "suspended") {
        try {
          await this.audioContext.resume();
          this.log("AudioContext resumed successfully");
        } catch (error) {
          this.log("Failed to resume AudioContext:", error);
        }
      }

      // Force unlock audio system
      await this.forceUnlockAudio();

      // Ensure all preloaded audio is ready
      await this.ensureAudioReady();

      // Remove listeners after first interaction
      document.removeEventListener("click", enableAudio);
      document.removeEventListener("keydown", enableAudio);
      document.removeEventListener("touchstart", enableAudio);
    };

    document.addEventListener("click", enableAudio, { once: true });
    document.addEventListener("keydown", enableAudio, { once: true });
    document.addEventListener("touchstart", enableAudio, { once: true });
  }

  private preloadAudio(): void {
    // Only preload in browser environment
    if (typeof window === "undefined" || typeof Audio === "undefined") {
      this.log("Skipping audio preload in SSR environment");
      return;
    }

    Object.entries(AUDIO_SOUNDS).forEach(([key, config]) => {
      if (config.preload) {
        try {
          this.createAudioElement(key, config);
        } catch (error) {
          this.log(`Failed to preload audio '${key}':`, error);
        }
      }
    });
  }

  private async ensureAudioReady(): Promise<void> {
    // Ensure all preloaded audio elements are ready to play
    const promises: Promise<void>[] = [];

    this.audioCache.forEach((audio, key) => {
      const promise = new Promise<void>((resolve) => {
        if (audio.readyState >= 2) {
          // HAVE_CURRENT_DATA
          resolve();
        } else {
          const handleCanPlay = () => {
            audio.removeEventListener("canplay", handleCanPlay);
            audio.removeEventListener("error", handleError);
            resolve();
          };

          const handleError = () => {
            audio.removeEventListener("canplay", handleCanPlay);
            audio.removeEventListener("error", handleError);
            this.log(`Audio '${key}' failed to load`);
            resolve(); // Resolve anyway to not block other audio
          };

          audio.addEventListener("canplay", handleCanPlay);
          audio.addEventListener("error", handleError);

          // Load the audio if not already loading
          if (audio.readyState === 0) {
            audio.load();
          }
        }
      });

      promises.push(promise);
    });

    await Promise.all(promises);
    this.log("All audio elements are ready");
  }

  private attemptAudioUnlock(): void {
    // Try to unlock audio immediately without user interaction
    if (typeof window === "undefined") return;

    // Use the consolidated forceUnlockAudio method
    this.forceUnlockAudio().catch((error) => {
      this.log("Failed to unlock audio on initialization:", error);
    });

    // Also try after a short delay for better reliability
    setTimeout(() => {
      this.forceUnlockAudio().catch((error) => {
        this.log("Failed to unlock audio on delayed attempt:", error);
      });
    }, 100);
  }

  private createAudioElement(
    key: string,
    config: AudioConfig
  ): HTMLAudioElement {
    // Check if we're in a browser environment
    if (typeof Audio === "undefined") {
      throw new Error("Audio is not available in SSR environment");
    }

    const audio = new Audio(config.data);
    audio.volume = (config.volume ?? 1) * this.masterVolume;
    audio.loop = config.loop ?? false;
    audio.preload = "auto";

    // Store original volume for master volume adjustments
    audio.dataset.originalVolume = String(config.volume ?? 1);
    audio.dataset.soundKey = key;

    // Add error handling for audio loading
    audio.addEventListener("error", (e) => {
      this.log(`Audio '${key}' failed to load:`, e);
    });

    // Store in cache
    this.audioCache.set(key, audio);

    return audio;
  }

  private log(...args: unknown[]): void {
    if (this.debug) {
      logger.debug({ context: "AudioManager", details: args }, "Audio event");
    }
  }

  subscribe(listener: (state: AudioStateSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.snapshot());
    return () => this.listeners.delete(listener);
  }

  private snapshot(): AudioStateSnapshot {
    return {
      masterVolume: this.masterVolume,
      isEnabled: this.isEnabled,
      hasUserInteracted: this.userInteracted,
    };
  }

  private notify(): void {
    const state = this.snapshot();
    this.listeners.forEach((listener) => listener(state));
  }

  private canPlayAudio(): boolean {
    if (!this.isEnabled) {
      this.log("Audio is disabled");
      return false;
    }

    // Allow audio to play even without user interaction - the play method will handle
    // autoplay policy errors gracefully
    if (
      this.respectUserPreferences &&
      !this.userInteracted &&
      typeof window !== "undefined"
    ) {
      this.log("Attempting to play audio without user interaction");
    }

    return true;
  }

  /**
   * Play a sound by key
   */
  async play(
    soundKey: AudioSoundKey,
    options: PlayOptions = {}
  ): Promise<HTMLAudioElement | null> {
    if (!this.canPlayAudio()) {
      return null;
    }

    const config = AUDIO_SOUNDS[soundKey];
    if (!config) {
      this.log(`Sound '${soundKey}' not found`);
      return null;
    }

    try {
      let audio = this.audioCache.get(soundKey);

      if (!audio) {
        audio = this.createAudioElement(soundKey, config);
      }

      // Ensure audio is ready before playing
      if (audio.readyState < 2) {
        this.log(`Audio '${soundKey}' not ready, waiting...`);
        await new Promise<void>((resolve) => {
          if (audio.readyState >= 2) {
            resolve();
          } else {
            const handleCanPlay = () => {
              audio.removeEventListener("canplay", handleCanPlay);
              audio.removeEventListener("error", handleError);
              resolve();
            };

            const handleError = () => {
              audio.removeEventListener("canplay", handleCanPlay);
              audio.removeEventListener("error", handleError);
              resolve(); // Continue anyway
            };

            audio.addEventListener("canplay", handleCanPlay);
            audio.addEventListener("error", handleError);

            // Load the audio if not already loading
            if (audio.readyState === 0) {
              audio.load();
            }
          }
        });
      }

      // Clone audio element to allow overlapping sounds
      const audioClone = audio.cloneNode(true) as HTMLAudioElement;
      audioClone.dataset.soundKey = soundKey;
      this.activeAudio.add(audioClone);

      // Apply options
      audioClone.volume =
        (options.volume ?? config.volume ?? 1) * this.masterVolume;
      audioClone.loop = options.loop ?? config.loop ?? false;

      // Apply fade in
      if (options.fadeIn && options.fadeIn > 0) {
        const targetVolume =
          (options.volume ?? config.volume ?? 1) * this.masterVolume;
        audioClone.volume = 0;
        const fadeStep = targetVolume / (options.fadeIn / 16); // 60fps
        const fadeInterval = setInterval(() => {
          audioClone.volume = Math.min(
            audioClone.volume + fadeStep,
            targetVolume
          );
          if (audioClone.volume >= targetVolume) {
            clearInterval(fadeInterval);
          }
        }, 16);
      }

      // Set up event listeners
      audioClone.addEventListener("ended", () => {
        this.activeAudio.delete(audioClone);
        options.onEnd?.();
        this.log(`Sound '${soundKey}' ended`);
      });

      audioClone.addEventListener("error", (e) => {
        this.activeAudio.delete(audioClone);
        const error = new Error(`Failed to play sound '${soundKey}': ${e}`);
        this.log("Audio error:", error);
        options.onError?.(error);
      });

      // Apply delay
      if (options.delay && options.delay > 0) {
        setTimeout(() => {
          this.playAudioElement(audioClone, options);
        }, options.delay);
      } else {
        await this.playAudioElement(audioClone, options);
      }

      return audioClone;
    } catch (error) {
      this.log(`Error playing sound '${soundKey}':`, error);
      options.onError?.(error as Error);
      return null;
    }
  }

  private async playAudioElement(
    audio: HTMLAudioElement,
    options: PlayOptions
  ): Promise<void> {
    try {
      options.onStart?.();
      await audio.play();
      this.log(`Playing sound with volume: ${audio.volume}`);
    } catch (error) {
      // Handle autoplay policy errors
      if (error instanceof Error && error.name === "NotAllowedError") {
        this.log(
          "Autoplay blocked, attempting to resume AudioContext and retry"
        );

        // Try to resume AudioContext and retry
        if (this.audioContext?.state === "suspended") {
          try {
            await this.audioContext.resume();
            this.log("AudioContext resumed, retrying audio playback");

            // Retry playing the audio
            await audio.play();
            this.log(
              `Playing sound with volume: ${audio.volume} (after retry)`
            );
            return;
          } catch (retryError) {
            this.log("Retry failed:", retryError);
          }
        }

        this.log("Autoplay blocked, user interaction required");
        this.userInteracted = false;
      }
      throw error;
    }
  }

  /**
   * Stop a specific sound or all sounds
   */
  stop(soundKey?: string): void {
    if (soundKey) {
      const audio = this.audioCache.get(soundKey);
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      this.activeAudio.forEach((active) => {
        if (active.dataset.soundKey === soundKey) {
          active.pause();
          active.currentTime = 0;
          this.activeAudio.delete(active);
        }
      });
    } else {
      // Stop all sounds
      this.audioCache.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
      this.activeAudio.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
      this.activeAudio.clear();
    }
  }

  /**
   * Set master volume (0.0 to 1.0)
   */
  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));

    // Update all cached audio elements
    this.audioCache.forEach((audio) => {
      const originalVolume = parseFloat(audio.dataset.originalVolume || "1");
      audio.volume = originalVolume * this.masterVolume;
    });
    this.activeAudio.forEach((audio) => {
      audio.volume =
        Number(audio.dataset.originalVolume ?? "1") * this.masterVolume;
    });
    this.notify();
  }

  /**
   * Enable or disable audio
   */
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stop(); // Stop all sounds when disabled
    }
    this.notify();
  }

  /**
   * Get current master volume
   */
  getMasterVolume(): number {
    return this.masterVolume;
  }

  /**
   * Check if audio is enabled
   */
  isAudioEnabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Check if user has interacted (for autoplay)
   */
  hasUserInteracted(): boolean {
    return this.userInteracted;
  }

  /**
   * Force preload all audio files for immediate playback
   */
  async preloadAllAudio(): Promise<void> {
    if (typeof window === "undefined" || typeof Audio === "undefined") {
      this.log("Skipping audio preload in SSR environment");
      return;
    }

    const preloadPromises = Object.entries(AUDIO_SOUNDS).map(
      async ([key, config]) => {
        if (config.preload) {
          try {
            const audio = this.createAudioElement(key, config);
            // Wait for the audio to be ready
            if (audio.readyState < 2) {
              await new Promise<void>((resolve) => {
                if (audio.readyState >= 2) {
                  resolve();
                } else {
                  const handleCanPlay = () => {
                    audio.removeEventListener("canplay", handleCanPlay);
                    audio.removeEventListener("error", handleError);
                    resolve();
                  };

                  const handleError = () => {
                    audio.removeEventListener("canplay", handleCanPlay);
                    audio.removeEventListener("error", handleError);
                    this.log(`Failed to preload '${key}'`);
                    resolve(); // Continue with other audio
                  };

                  audio.addEventListener("canplay", handleCanPlay);
                  audio.addEventListener("error", handleError);

                  if (audio.readyState === 0) {
                    audio.load();
                  }
                }
              });
            }
            this.log(`Preloaded audio '${key}'`);
          } catch (error) {
            this.log(`Failed to preload audio '${key}':`, error);
          }
        }
      }
    );

    await Promise.all(preloadPromises);
    this.log("All audio preloading completed");
  }

  /**
   * Force unlock audio system (bypass user interaction requirement)
   */
  async forceUnlockAudio(): Promise<boolean> {
    if (typeof window === "undefined") return false;

    try {
      // Resume AudioContext if suspended
      if (this.audioContext?.state === "suspended") {
        await this.audioContext.resume();
        this.log("AudioContext resumed via force unlock");
      }

      // Create and play a silent audio to unlock the system
      const buffer = this.audioContext?.createBuffer(1, 1, 22050);
      if (buffer) {
        const source = this.audioContext?.createBufferSource();
        if (source) {
          source.buffer = buffer;
          source.connect(this.audioContext!.destination);
          source.start();
        }
      }

      this.userInteracted = true;
      this.notify();
      this.log("Audio system force unlocked successfully");
      return true;
    } catch (error) {
      this.log("Failed to force unlock audio:", error);
      return false;
    }
  }

  /**
   * Check if audio system is ready for immediate playback
   */
  isAudioReady(): boolean {
    if (!this.isEnabled) return false;
    if (!this.userInteracted && this.respectUserPreferences) return false;
    if (this.audioContext?.state === "suspended") return false;

    // Check if at least one audio file is ready
    for (const audio of this.audioCache.values()) {
      if (audio.readyState >= 2) return true;
    }

    return this.audioCache.size === 0; // If no audio cached, consider ready
  }

  /**
   * Clean up resources
   */
  destroy(): void {
    this.stop();
    this.audioCache.clear();
    this.activeAudio.clear();
    this.listeners.clear();
    if (this.audioContext) {
      this.audioContext.close();
    }
  }
}

// Lazy initialization for SSR compatibility
let audioManagerInstance: AudioManager | null = null;

const serverAudioService: AudioService = {
  play: async () => null,
  stop: () => undefined,
  setMasterVolume: () => undefined,
  setEnabled: () => undefined,
  getMasterVolume: () => 0,
  isAudioEnabled: () => false,
  hasUserInteracted: () => false,
  preloadAllAudio: async () => undefined,
  forceUnlockAudio: async () => false,
  isAudioReady: () => false,
  destroy: () => undefined,
  subscribe: () => () => undefined,
};

export const getAudioManager = (): AudioService => {
  if (typeof window === "undefined" || typeof Audio === "undefined") {
    return serverAudioService;
  }
  if (!audioManagerInstance) {
    audioManagerInstance = new AudioManager({
      debug: process.env.NODE_ENV === "development",
    });
  }
  return audioManagerInstance;
};
