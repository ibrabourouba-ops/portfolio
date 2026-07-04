import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional classNames and resolve Tailwind conflicts.
 * @param {...(string|Object|Array)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
