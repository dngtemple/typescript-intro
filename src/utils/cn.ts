import clsx from 'clsx';
import type { ClassValue } from 'clsx';
import {twMerge} from 'tailwind-merge';

/**
 * Combines class names conditionally and resolves TailwindCSS class conflicts.
 *
 * This function merges class names using `clsx` for conditional logic
 * and `tailwind-merge` to handle TailwindCSS-specific class conflicts.
 *
 * @param classes - A list of class names, objects, or arrays to merge.
 * @returns A single string of merged and conflict-resolved class names.
 *
 * @example
 * ```typescript
 * const buttonClass = cn(
 *   'base-class',
 *   { 'bg-red-500': true, 'bg-blue-500': false }, // Conditional classes
 *   'hover:bg-green-500' // Static classes
 * );
 */
export function cn(...classes: ClassValue[]): string {
    return twMerge(clsx(...classes));
}
