// The year recap: which Fridays had an order, and which favourites are saved. Pure functions, no DOM.

export const ORDER_DAYS_KEY = 'furn-zaatar:orderdays';
export const MAX_DAYS = 400;
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Local calendar day as YYYY-MM-DD. Never toISOString(): that is the UTC day. */
export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function isDayKey(v: unknown): v is string {
  if (typeof v !== 'string') return false;
  const m = DAY.exec(v);
  if (!m) return false;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return dayKey(d) === v;
}

/** Stored order days: valid calendar days only, no repeats, the newest MAX_DAYS kept. */
export function cleanDays(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter(isDayKey))].sort().slice(-MAX_DAYS);
}

export function addDay(days: readonly string[], day: string): string[] {
  if (!isDayKey(day)) return [...days];
  return [...new Set([...days, day])].sort().slice(-MAX_DAYS);
}

/** Every Friday of a year as a day key, in order. */
export function fridaysOfYear(year: number): string[] {
  const out: string[] = [];
  for (let d = new Date(year, 0, 1); d.getFullYear() === year; d.setDate(d.getDate() + 1)) {
    if (d.getDay() === 5) out.push(dayKey(d));
  }
  return out;
}

export type Recap = { year: number; fridays: string[]; favs: string[]; sample: boolean };

/** Example data, shown only when the visitor has nothing saved for the year. It is labelled as an example everywhere. */
export const SAMPLE_FAVS: readonly string[] = ['zaatar', 'cheese', 'knafeh'];
export const sampleFridays = (year: number): string[] => fridaysOfYear(year).filter((_, i) => i % 3 !== 1);

/** The recap for one year: the Fridays with an order (order log and saved past baskets together) and the saved favourites. */
export function recapFor(year: number, orderDays: readonly string[], favs: readonly string[]): Recap {
  const ordered = new Set(orderDays.filter(isDayKey));
  const yearFridays = fridaysOfYear(year).filter((d) => ordered.has(d));
  if (yearFridays.length === 0 && favs.length === 0) {
    return { year, fridays: sampleFridays(year), favs: [...SAMPLE_FAVS], sample: true };
  }
  return { year, fridays: yearFridays, favs: [...favs], sample: false };
}

/** The two years the card works for: this year and the one before. */
export function yearChoices(now: Date): [number, number] {
  return [now.getFullYear(), now.getFullYear() - 1];
}
