// Share a basket as a link: the lines travel in the URL hash, and every field is checked on opening. Pure, no DOM.

export type Line = { id: string; size: string; extras: string[]; qty: number };
export type Choice = { id: string; delta: number };
/** Menu facts the basket needs: base price in JOD, and the sizes and extras each item allows. */
export type Catalog = Record<string, { price: number; sizes: Choice[]; extras: Choice[] }>;

export const MAX_LINES = 30;
export const MAX_QTY = 99;
/** The whole token in the link, after the "d=" part. Longer links are refused, never cut. */
export const MAX_TOKEN = 2048;

/** Compact JSON, then base64url of its UTF-8 bytes. Null when the token would be too long to share. */
export function toToken(value: unknown): string | null {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  const token = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return token.length <= MAX_TOKEN ? token : null;
}

/** Reads a token back. Undefined for anything that is not a well-formed token of JSON text. */
export function fromToken(token: string): unknown {
  if (token.length === 0 || token.length > MAX_TOKEN || !/^[A-Za-z0-9_-]+$/.test(token)) return undefined;
  const b64 = token.replace(/-/g, '+').replace(/_/g, '/');
  try {
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    return undefined;
  }
}

/** Keeps a basket only if every line is one the menu offers: known item, its size, its extras, a whole quantity. */
export function cleanLines(raw: unknown, catalog: Catalog): Line[] | null {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > MAX_LINES) return null;
  const out: Line[] = [];
  for (const r of raw) {
    const x = r as { id?: unknown; size?: unknown; extras?: unknown; qty?: unknown } | null;
    const item = x && typeof x.id === 'string' ? catalog[x.id] : undefined;
    if (!item || !x) return null;
    const size = typeof x.size === 'string' ? x.size : '';
    const sizeOk = item.sizes.length ? item.sizes.some((s) => s.id === size) : size === '';
    if (!sizeOk) return null;
    if (!Array.isArray(x.extras) || !x.extras.every((e) => typeof e === 'string' && item.extras.some((o) => o.id === e))) return null;
    if (typeof x.qty !== 'number' || !Number.isInteger(x.qty) || x.qty < 1 || x.qty > MAX_QTY) return null;
    out.push({ id: x.id as string, size, extras: [...new Set(x.extras as string[])].sort(), qty: x.qty });
  }
  return out;
}

/** The lines in a shared link, or null when the link is broken or was edited by hand. */
export function decodeBasket(token: string, catalog: Catalog): Line[] | null {
  const raw = fromToken(token);
  if (!Array.isArray(raw)) return null;
  const objects = raw.map((r) => (Array.isArray(r) ? { id: r[0], size: r[1], extras: r[2], qty: r[3] } : null));
  return cleanLines(objects, catalog);
}

/** The link for these lines, or null when there are none or they are too many to fit. */
export function encodeBasket(lines: readonly Line[]): string | null {
  if (!lines.length || lines.length > MAX_LINES) return null;
  return toToken(lines.map((l) => [l.id, l.size, l.extras, l.qty]));
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** One piece at today's menu price, with the chosen size and extras. */
export function unitPrice(l: Line, catalog: Catalog): number {
  const c = catalog[l.id];
  const size = c.sizes.find((s) => s.id === l.size)?.delta ?? 0;
  const extras = l.extras.reduce((sum, e) => sum + (c.extras.find((o) => o.id === e)?.delta ?? 0), 0);
  return round3(c.price + size + extras);
}

export const lineTotal = (l: Line, catalog: Catalog) => round3(unitPrice(l, catalog) * l.qty);
export const basketTotal = (lines: readonly Line[], catalog: Catalog) => round3(lines.reduce((s, l) => s + lineTotal(l, catalog), 0));
export const piecesIn = (lines: readonly Line[]) => lines.reduce((s, l) => s + l.qty, 0);

export type Names = { items: Record<string, string>; sizes: Record<string, string>; extras: Record<string, string>; currency: string };

/** The catalog the rest of the site uses, built from the menu items and their option rules (content.ts). */
export function catalogFrom(
  items: readonly { id: string; cat: string; price: number }[],
  rules: Readonly<Record<string, { sizes: readonly Choice[]; extras: readonly Choice[] } | undefined>>,
): Catalog {
  return Object.fromEntries(items.map((m) => [m.id, { price: m.price, sizes: [...(rules[m.cat]?.sizes ?? [])], extras: [...(rules[m.cat]?.extras ?? [])] }]));
}

/** The basket as the cart stores it. Lines that are not valid on the menu any more are dropped one by one. */
export function cartLines(text: string | null, catalog: Catalog): Line[] {
  try {
    const raw: unknown = JSON.parse(text ?? 'null');
    return Array.isArray(raw) ? raw.flatMap((r) => cleanLines([r], catalog) ?? []) : [];
  } catch {
    return [];
  }
}

/** "2 × Akkawi cheese" and "Large · Extra oil" for one basket line. */
export function lineLabel(l: Line, names: Names): { title: string; options: string } {
  const options = [l.size ? names.sizes[l.size] ?? '' : '', ...l.extras.map((e) => names.extras[e] ?? '')].filter(Boolean).join(' · ');
  return { title: `${l.qty} × ${names.items[l.id] ?? l.id}`, options };
}
