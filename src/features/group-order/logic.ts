// Group order maths and checks. Pure functions, no DOM.
// Money is kept in fils (1 JOD = 1000 fils) so splits add up exactly.

export const MAX_PEOPLE = 8;
export const MAX_QTY = 20;
export const NAME_MAX = 20;

export type Person = { id: string; name: string };
/** personId -> itemId -> quantity (only quantities above zero are stored) */
export type Picks = Record<string, Record<string, number>>;
export type PricedItem = { id: string; price: number };

export type NameCheck = { ok: true; name: string } | { ok: false; reason: 'empty' | 'long' | 'symbols' };

/** Tidies a typed name: collapses spaces, then needs a letter or digit and at most NAME_MAX characters. */
export function checkName(raw: string): NameCheck {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (!s) return { ok: false, reason: 'empty' };
  if ([...s].length > NAME_MAX) return { ok: false, reason: 'long' };
  if (!/[\p{L}\p{N}]/u.test(s)) return { ok: false, reason: 'symbols' };
  return { ok: true, name: s };
}

export function addPerson(people: readonly Person[], name: string, id: string): Person[] {
  if (people.length >= MAX_PEOPLE) return [...people];
  return [...people, { id, name }];
}

export function removePerson(people: readonly Person[], picks: Picks, id: string): { people: Person[]; picks: Picks } {
  const rest = { ...picks };
  delete rest[id];
  return { people: people.filter((p) => p.id !== id), picks: rest };
}

/** Sets a quantity, clamped to a whole number from 0 to MAX_QTY. Zero removes the line. */
export function setQty(picks: Picks, personId: string, itemId: string, qty: number): Picks {
  const q = Number.isFinite(qty) ? Math.min(MAX_QTY, Math.max(0, Math.floor(qty))) : 0;
  const mine = { ...(picks[personId] ?? {}) };
  if (q === 0) delete mine[itemId];
  else mine[itemId] = q;
  const next = { ...picks };
  if (Object.keys(mine).length) next[personId] = mine;
  else delete next[personId];
  return next;
}

export function qtyOf(picks: Picks, personId: string, itemId: string): number {
  return picks[personId]?.[itemId] ?? 0;
}

/** Splits an amount in fils across n people. Remainder fils go to the first people, so the parts add up exactly. */
export function splitEvenly(totalFils: number, n: number): number[] {
  if (n <= 0) return [];
  const base = Math.floor(totalFils / n);
  const rest = totalFils - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < rest ? 1 : 0));
}

export type PersonSummary = {
  id: string;
  name: string;
  lines: { id: string; qty: number; fils: number }[];
  subtotalFils: number;
  shareFils: number;
};

export function summarise(people: readonly Person[], picks: Picks, items: readonly PricedItem[]) {
  const price = new Map(items.map((i) => [i.id, Math.round(i.price * 1000)]));
  const shares = splitEvenly(
    people.reduce((sum, p) => sum + subtotalOf(p.id), 0),
    people.length,
  );
  function subtotalOf(personId: string): number {
    return Object.entries(picks[personId] ?? {}).reduce((s, [id, q]) => s + (price.get(id) ?? 0) * q, 0);
  }
  const rows: PersonSummary[] = people.map((p, i) => {
    const lines = Object.entries(picks[p.id] ?? {})
      .filter(([id, q]) => q > 0 && price.has(id))
      .map(([id, qty]) => ({ id, qty, fils: (price.get(id) ?? 0) * qty }));
    return { id: p.id, name: p.name, lines, subtotalFils: subtotalOf(p.id), shareFils: shares[i] ?? 0 };
  });
  const totalFils = rows.reduce((s, r) => s + r.subtotalFils, 0);
  return { rows, totalFils, total: totalFils / 1000 };
}

/** Keeps only well-formed people and picks from storage, so an old or edited value cannot break the page. */
export function cleanStored(raw: unknown, knownItems: readonly string[]): { people: Person[]; picks: Picks } {
  const out: { people: Person[]; picks: Picks } = { people: [], picks: {} };
  if (!raw || typeof raw !== 'object') return out;
  const data = raw as { people?: unknown; picks?: unknown };
  const seen = new Set<string>();
  if (Array.isArray(data.people)) {
    for (const p of data.people) {
      if (out.people.length >= MAX_PEOPLE || !p || typeof p !== 'object') continue;
      const { id, name } = p as { id?: unknown; name?: unknown };
      if (typeof id !== 'string' || id.length > 40 || seen.has(id)) continue;
      const check = checkName(typeof name === 'string' ? name : '');
      if (!check.ok) continue;
      seen.add(id);
      out.people.push({ id, name: check.name });
    }
  }
  if (data.picks && typeof data.picks === 'object') {
    for (const [pid, lines] of Object.entries(data.picks as Record<string, unknown>)) {
      if (!seen.has(pid) || !lines || typeof lines !== 'object') continue;
      for (const [item, q] of Object.entries(lines as Record<string, unknown>)) {
        if (!knownItems.includes(item) || typeof q !== 'number') continue;
        out.picks = setQty(out.picks, pid, item, q);
      }
    }
  }
  return out;
}
