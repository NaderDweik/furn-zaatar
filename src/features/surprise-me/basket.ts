// The one rule for reading the basket that the roulette, the party tray planner and the Ramadan trays share.
// The basket (see Site.astro) keeps a list of lines { id, size, extras, qty } under one storage key, with at most
// LINE_MAX pieces on a line. A suggestion is added at the item's default size with no extras, so only that line counts.

export const CART_KEY = 'furn-zaatar:cart';
export const LINE_MAX = 99;

/** The stored basket, or null when it is missing, unreadable or storage is blocked. */
export function loadBasket(read: () => string | null = () => window.localStorage.getItem(CART_KEY)): unknown {
  try {
    return JSON.parse(read() ?? 'null');
  } catch {
    return null;
  }
}

/** Pieces already in the basket line each item would be added to (default size, no extras). */
export function usedByItem(raw: unknown, sizes: Readonly<Record<string, string>>): Record<string, number> {
  const used: Record<string, number> = {};
  if (!Array.isArray(raw)) return used;
  for (const l of raw as { id?: unknown; size?: unknown; extras?: unknown; qty?: unknown }[]) {
    if (!l || typeof l.id !== 'string') continue;
    if ((typeof l.size === 'string' ? l.size : '') !== (sizes[l.id] ?? '')) continue;
    if (Array.isArray(l.extras) && l.extras.length) continue;
    used[l.id] = (used[l.id] ?? 0) + (Number(l.qty) || 0);
  }
  return used;
}

/** Pieces the basket line can still take, given how many are there already. */
export function roomLeft(existing: number): number {
  return Math.max(0, LINE_MAX - Math.max(0, Math.floor(existing)));
}

/** Room left on each item's line. */
export function roomByItem(raw: unknown, sizes: Readonly<Record<string, string>>, ids: readonly string[]): Record<string, number> {
  const used = usedByItem(raw, sizes);
  return Object.fromEntries(ids.map((id) => [id, roomLeft(used[id] ?? 0)]));
}

/** The first of `wanted` that would go over the room left, or null when everything fits. */
export function firstOverRoom(wanted: readonly { id: string; qty: number }[], room: Readonly<Record<string, number>>): string | null {
  for (const w of wanted) {
    if (w.qty > (room[w.id] ?? LINE_MAX)) return w.id;
  }
  return null;
}
