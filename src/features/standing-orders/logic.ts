// Weekly standing order: the same basket every Friday at 10:00, local time. Pure functions, no DOM.
import { cleanLines, type Catalog, type Line } from '../share-basket/logic';

export const STANDING_KEY = 'furn-zaatar:standing';
export const FRIDAY = 5;
export const HOUR = 10;
export const COUNT = 4;
export const MAX_SKIPS = 60;

export type Standing = { lines: Line[]; paused: boolean; skipped: string[] };
export type Slot = { at: Date; day: string; skipped: boolean };

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Local calendar day as YYYY-MM-DD. Never toISOString(): that is the UTC day, and it moves the date after midnight in Amman. */
export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The next Fridays at 10:00 that are still ahead of `now`. Friday at 10:00 exactly already counts as passed. */
export function nextFridays(now: Date, count = COUNT): Date[] {
  const out: Date[] = [];
  for (let i = 0; out.length < count && i < 60; i++) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, HOUR);
    if (at.getDay() === FRIDAY && at.getTime() > now.getTime()) out.push(at);
  }
  return out;
}

export function slotsFor(now: Date, skipped: readonly string[], count = COUNT): Slot[] {
  return nextFridays(now, count).map((at) => {
    const day = dayKey(at);
    return { at, day, skipped: skipped.includes(day) };
  });
}

/** The order that goes into the basket: the first Friday shown that is not skipped. */
export function pickSlot(slots: readonly Slot[]): Slot | undefined {
  return slots.find((s) => !s.skipped);
}

export function toggleSkip(skipped: readonly string[], day: string): string[] {
  if (!DAY.test(day)) return [...skipped];
  if (skipped.includes(day)) return skipped.filter((d) => d !== day);
  return [...skipped, day].sort().slice(-MAX_SKIPS);
}

/** Validates a stored standing order. A bad line makes the whole order unreadable, so nothing half-valid is ever added. */
export function cleanStanding(raw: unknown, catalog: Catalog): Standing | null {
  if (!raw || typeof raw !== 'object') return null;
  const { lines, paused, skipped } = raw as { lines?: unknown; paused?: unknown; skipped?: unknown };
  const good = cleanLines(lines, catalog);
  if (!good) return null;
  const days = Array.isArray(skipped) ? [...new Set(skipped.filter((d): d is string => typeof d === 'string' && DAY.test(d)))].sort().slice(-MAX_SKIPS) : [];
  return { lines: good, paused: paused === true, skipped: days };
}
