import type { MonthRange, Quota } from "./types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

export function formatRange(range: MonthRange | null): string {
  return range ? `${MONTHS[range[0] - 1]} - ${MONTHS[range[1] - 1]}` : "Closed all year (protected)";
}

/** 10000 -> "10 000" (manual so server and browser always print the same). */
export function formatNumber(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatQuota(q: Quota): string {
  return q.value === 0 ? "None (0)" : `${formatNumber(q.value)} ${q.unit}`;
}

export const PRESENCE_LABEL = { high: "High", moderate: "Moderate", low: "Low" } as const;
