// Breakfast roulette: a spread of menu items that fits a budget. Pure functions, no DOM.
// Money is kept in fils (1 JOD = 1000 fils), the same unit as the group order, so totals add up exactly.

export const MOODS = ['classic', 'sweet', 'light', 'hungry'] as const;
export type Mood = (typeof MOODS)[number];

export const MIN_BUDGET_FILS = 1000;
export const MAX_BUDGET_FILS = 50000;
export const MIN_PEOPLE = 1;
export const MAX_PEOPLE = 10;

/** Menu categories each mood draws from, and how many pieces each person should get. */
export const MOOD_RULES: Record<Mood, { cats: readonly string[]; perPerson: number }> = {
  classic: { cats: ['manakeesh', 'kaak', 'drinks'], perPerson: 2 },
  sweet: { cats: ['sweets', 'pastries', 'drinks'], perPerson: 2 },
  light: { cats: ['kaak', 'drinks'], perPerson: 1 },
  hungry: { cats: ['manakeesh', 'pastries', 'kaak', 'drinks'], perPerson: 3 },
};

export type Priced = { id: string; cat: string; price: number };
export type Rng = () => number;
export type Spread = { lines: { id: string; qty: number }[]; pieces: number; totalFils: number; leftFils: number };

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Trims, turns Arabic-Indic digits and the Arabic decimal mark into the Latin forms. */
export function normaliseNumber(raw: string): string {
  return raw
    .trim()
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[٫,،]/g, '.');
}

export type ParseResult<T> = { ok: true; value: T } | { ok: false; reason: 'empty' | 'format' | 'range' };

/** A budget in JOD with up to three decimals, between MIN and MAX. Returns fils. */
export function parseBudget(raw: string): ParseResult<number> {
  const s = normaliseNumber(raw);
  if (!s) return { ok: false, reason: 'empty' };
  if (!/^\d{1,5}(\.\d{1,3})?$/.test(s)) return { ok: false, reason: 'format' };
  const fils = Math.round(Number(s) * 1000);
  if (fils < MIN_BUDGET_FILS || fils > MAX_BUDGET_FILS) return { ok: false, reason: 'range' };
  return { ok: true, value: fils };
}

/** A whole number of people from MIN to MAX. */
export function parsePeople(raw: string): ParseResult<number> {
  const s = normaliseNumber(raw);
  if (!s) return { ok: false, reason: 'empty' };
  if (!/^\d{1,3}$/.test(s)) return { ok: false, reason: 'format' };
  const n = Number(s);
  if (n < MIN_PEOPLE || n > MAX_PEOPLE) return { ok: false, reason: 'range' };
  return { ok: true, value: n };
}

/**
 * Picks pieces one at a time from the mood's categories, never going over the budget,
 * until each person has their share. Lines are grouped by item, so the basket gets one line per item.
 * `room` is how many more pieces each item's basket line can take (the basket stops at 99); an item with no room is left out.
 */
export function buildSpread(opts: { budgetFils: number; people: number; mood: Mood; items: readonly Priced[]; rng: Rng; room?: Readonly<Record<string, number>> }): Spread {
  const rule = MOOD_RULES[opts.mood];
  const pool = opts.items
    .filter((i) => rule.cats.includes(i.cat))
    .map((i) => ({ id: i.id, fils: Math.round(i.price * 1000) }))
    .filter((i) => i.fils > 0);
  const target = opts.people * rule.perPerson;
  const counts = new Map<string, number>();
  let left = opts.budgetFils;
  let pieces = 0;
  while (pieces < target) {
    const fits = pool.filter((p) => p.fils <= left && (counts.get(p.id) ?? 0) < (opts.room?.[p.id] ?? Infinity));
    if (!fits.length) break;
    const pick = fits[Math.min(fits.length - 1, Math.floor(opts.rng() * fits.length))];
    counts.set(pick.id, (counts.get(pick.id) ?? 0) + 1);
    left -= pick.fils;
    pieces += 1;
  }
  const lines = [...counts].map(([id, qty]) => ({ id, qty }));
  return { lines, pieces, totalFils: opts.budgetFils - left, leftFils: left };
}
