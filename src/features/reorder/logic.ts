// Favourites and past baskets for one-tap reorder. Pure functions, no DOM.

export const MAX_FAVS = 12;
export const MAX_HISTORY = 5;
export const MAX_QTY = 99;

export type Line = { id: string; size: string; extras: string[]; qty: number };

/** Option ids from the site's option rules (content.ts). Stored values outside these are dropped. */
export const SIZE_IDS: readonly string[] = ['regular', 'large', 'small'];
export const EXTRA_IDS: readonly string[] = ['oil', 'cheese', 'muhammara', 'tomatoMint', 'labneh', 'zaatarOil'];
export type Basket = { at: number; lines: Line[] };

/** Toggles a favourite. Unknown items and anything past the limit are ignored. */
export function toggleFav(favs: readonly string[], id: string, known: readonly string[]): string[] {
  if (favs.includes(id)) return favs.filter((f) => f !== id);
  if (!known.includes(id) || favs.length >= MAX_FAVS) return [...favs];
  return [...favs, id];
}

export function cleanFavs(raw: unknown, known: readonly string[]): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const v of raw) {
    if (typeof v === 'string' && known.includes(v) && !out.includes(v) && out.length < MAX_FAVS) out.push(v);
  }
  return out;
}

/** Keeps the newest baskets first and never more than MAX_HISTORY. Empty baskets are not kept. */
export function pushBasket(history: readonly Basket[], lines: readonly Line[], at: number): Basket[] {
  if (!lines.length) return [...history];
  return [{ at, lines: lines.map((l) => ({ ...l, extras: [...l.extras] })) }, ...history].slice(0, MAX_HISTORY);
}

/** Validates stored baskets. Bad lines are dropped; a basket with no good lines is dropped. */
export function cleanHistory(raw: unknown, known: readonly string[]): Basket[] {
  if (!Array.isArray(raw)) return [];
  const out: Basket[] = [];
  for (const entry of raw) {
    if (out.length >= MAX_HISTORY || !entry || typeof entry !== 'object') continue;
    const { at, lines } = entry as { at?: unknown; lines?: unknown };
    if (typeof at !== 'number' || !Number.isFinite(at) || !Array.isArray(lines)) continue;
    const good = lines.flatMap((l): Line[] => {
      if (!l || typeof l !== 'object') return [];
      const x = l as { id?: unknown; size?: unknown; extras?: unknown; qty?: unknown };
      if (typeof x.id !== 'string' || !known.includes(x.id)) return [];
      if (typeof x.qty !== 'number' || !Number.isInteger(x.qty) || x.qty < 1) return [];
      const size = typeof x.size === 'string' && SIZE_IDS.includes(x.size) ? x.size : '';
      const extras = Array.isArray(x.extras)
        ? [...new Set(x.extras.filter((e): e is string => typeof e === 'string' && EXTRA_IDS.includes(e)))].slice(0, 10)
        : [];
      return [{ id: x.id, size, extras, qty: Math.min(MAX_QTY, x.qty) }];
    });
    if (good.length) out.push({ at, lines: good });
  }
  return out;
}

/** "2 × Zaatar, 1 × Tea" style summary of a basket, using the menu names. */
export function summaryOf(lines: readonly Line[], names: Record<string, string>, sep: string): string {
  return lines.map((l) => `${l.qty} × ${names[l.id] ?? l.id}`).join(sep);
}
