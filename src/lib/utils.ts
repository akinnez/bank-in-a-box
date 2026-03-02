import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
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
