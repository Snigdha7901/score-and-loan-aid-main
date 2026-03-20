/**
 * utils.ts — Shared utility functions.
 *
 * Dependencies:
 *   - clsx           → Conditional class name builder
 *   - tailwind-merge → Deduplicates and merges Tailwind CSS classes
 *
 * Consumed by:
 *   - Nearly every component that accepts a `className` prop
 *   - All shadcn/ui components in src/components/ui/
 *   - Shared components in src/components/shared/
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn — Merges class names intelligently.
 * Combines clsx (conditional classes) with tailwind-merge (dedup Tailwind).
 *
 * @example cn("px-4 py-2", isActive && "bg-primary", className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
