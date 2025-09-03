import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatText(text: string, maxLength: number): string {
  const sentenceCase =
    text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  if (sentenceCase.length > maxLength) {
    return sentenceCase.substring(0, maxLength - 3) + "...";
  }
  return sentenceCase;
}
