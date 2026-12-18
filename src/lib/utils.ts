import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * A date input's local calendar day (`YYYY-MM-DD`). Date inputs and the stored
 * end-of-day timestamp must agree on the user's calendar, so this reads local
 * parts rather than the UTC date that `toISOString()` would produce.
 */
export function localDateInputValue(ts: number): string {
  const date = new Date(ts);
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * The end of a local calendar day for a `YYYY-MM-DD` input. Malformed and
 * overflowed dates return null instead of silently rolling into another day.
 */
export function endOfLocalDay(value: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 23, 59, 59, 999);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date.getTime();
}
