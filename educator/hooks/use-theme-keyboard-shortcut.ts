"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

/**
 * Hook for handling keyboard shortcuts related to theme
 * Currently supports Command + K (or Ctrl + K on Windows/Linux) to toggle theme
 */
export function useThemeKeyboardShortcut() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Command + K (Mac) or Ctrl + K (Windows/Linux)
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();

        // Toggle between light and dark themes
        let newTheme: string;
        if (theme === "light") {
          newTheme = "dark";
          setTheme("dark");
        } else if (theme === "dark") {
          newTheme = "system";
          setTheme("system");
        } else {
          // If system or any other theme, go to light
          newTheme = "light";
          setTheme("light");
        }

        // Show toast notification
        const themeDisplayName =
          newTheme === "system"
            ? "System"
            : newTheme.charAt(0).toUpperCase() + newTheme.slice(1);
        toast.success(`Theme changed to ${themeDisplayName}`, {
          description: `Switched to ${themeDisplayName.toLowerCase()} mode`,
          duration: 2000,
        });
      }
    };

    // Add event listener
    document.addEventListener("keydown", handleKeyDown);

    // Cleanup
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [theme, setTheme]);
}
