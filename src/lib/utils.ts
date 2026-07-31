import { clsx, type ClassValue } from "clsx";

/**
 * Lightweight class combiner.
 * No tailwind-merge (~88KB) — avoid conflicting utility pairs in call sites instead.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
