import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Debounces a function call, ensuring it only runs after a specified delay without being called again.
 *
 * @param func The function to debounce.
 * @param wait The delay in milliseconds.
 * @returns A new, debounced function.
 */
export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | number; // Use NodeJS.Timeout for Node environments or 'number' for browser environments

  return function executedFunction(...args: Parameters<T>): void {
    const later = (): void => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    // Set a new timer
    timeout = setTimeout(later, wait);
  };
}


/** Format an ISO date string to readable date */
export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
}

/** Generate a random unique ID */
export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

/** Mask all but the last 4 digits of an account number */
export function maskAccount(acct: string): string {
  return acct.replace(/\d(?=\d{4})/g, "•");
}

/** Get initials from a full name */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/** Calculate projected interest */
export function calcInterest(amount: number, ratePercent: number, months: number): number {
  return (amount * ratePercent * months) / (100 * 12);
}
