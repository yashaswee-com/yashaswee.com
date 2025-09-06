"use client";

import { useThemeKeyboardShortcut } from "@/hooks/use-theme-keyboard-shortcut";

/**
 * Component that handles theme keyboard shortcuts
 * This component doesn't render anything but sets up the keyboard event listeners
 */
export function ThemeKeyboardShortcutHandler() {
  useThemeKeyboardShortcut();
  return null;
}
