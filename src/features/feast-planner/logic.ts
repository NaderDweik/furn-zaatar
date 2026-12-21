// Party tray planner: guests and appetite give pieces, pieces are packed into trays. Pure functions, no DOM.
// Money is kept in fils (1 JOD = 1000 fils). A basket line holds at most LINE_MAX pieces, so planning checks the room left.

import { LINE_MAX } from '../surprise-me/basket';

export { LINE_MAX, roomLeft } from '../surprise-me/basket';

export const TRAY_SIZE = 12;
export const MIN_GUESTS = 1;
export const MAX_GUESTS = 200;

/** Pieces each guest should get, shared across the chosen items. */
export const APPETITE = { light: 2, normal: 3, generous: 4 } as const;
export type Appetite = keyof typeof APPETITE;
export const APPETITES = Object.keys(APPETITE) as Appetite[];

export type Priced = { id: string; price: number };
export type ParseResult<T> = { ok: true; value: T } | { ok: false; reason: 'empty' | 'format' | 'range' };

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Trims, and turns Arabic-Indic digits into Latin ones. */
export function normaliseDigits(raw: string): string {
  return raw.trim().replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

/** A whole number of guests from MIN to MAX. */
export function parseGuests(raw: string): ParseResult<number> {
  const s = normaliseDigits(raw);
  if (!s) return { ok: false, reason: 'empty' };
  if (!/^\d{1,4}$/.test(s)) return { ok: false, reason: 'format' };
  const n = Number(s);
  if (n < MIN_GUESTS || n > MAX_GUESTS) return { ok: false, reason: 'range' };
  return { ok: true, value: n };
}

export type PlanLine = { id: string; trays: number; pieces: number; fils: number };
export type Plan =
  | { ok: true; lines: PlanLine[]; pieces: number; trays: number; totalFils: number; neededPieces: number }
  | { ok: false; reason: 'none' }
  | { ok: false; reason: 'room'; id: string };

/**
 * Splits the pieces needed evenly across the chosen items, rounds each item up to whole trays,
 * and prices every piece at its menu price. `room` is how many more pieces the basket line can take
 * (LINE_MAX minus what is already there); a plan that does not fit is refused, never clamped.
 */
export function planTrays(opts: {
  guests: number;
  appetite: Appetite;
  selected: readonly string[];
  priced: readonly Priced[];
  room: Readonly<Record<string, number>>;
}): Plan {
  const price = new Map(opts.priced.filter((p) => p.price > 0).map((p) => [p.id, Math.round(p.price * 1000)]));
  const ids = [...new Set(opts.selected)].filter((id) => price.has(id));
  if (!ids.length) return { ok: false, reason: 'none' };
  const neededPieces = opts.guests * APPETITE[opts.appetite];
  const perItem = Math.ceil(neededPieces / ids.length);
  const lines: PlanLine[] = [];
  for (const id of ids) {
    const trays = Math.ceil(perItem / TRAY_SIZE);
    const pieces = trays * TRAY_SIZE;
    const limit = opts.room[id] ?? LINE_MAX;
    if (pieces > limit) return { ok: false, reason: 'room', id };
    lines.push({ id, trays, pieces, fils: (price.get(id) ?? 0) * pieces });
  }
  const pieces = lines.reduce((n, l) => n + l.pieces, 0);
  return { ok: true, lines, pieces, trays: lines.reduce((n, l) => n + l.trays, 0), totalFils: lines.reduce((n, l) => n + l.fils, 0), neededPieces };
}
