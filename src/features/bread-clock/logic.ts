// Batch plan and clock helpers for the bread clock. Pure functions, no DOM.

export type Batch = { hour: number; items: readonly string[] };

/** Which menu items come off the wood oven in each hour (24h clock, Amman time). */
export const BAKE_PLAN: readonly Batch[] = [
  { hour: 6, items: ['kaak', 'taboon'] },
  { hour: 7, items: ['zaatar', 'cheese'] },
  { hour: 8, items: ['zaatar', 'muhammara'] },
  { hour: 9, items: ['fatayer', 'sambousek'] },
  { hour: 10, items: ['zaatar', 'cheese'] },
  { hour: 11, items: ['kaak', 'kaakEgg'] },
  { hour: 14, items: ['zaatar', 'cheese'] },
  { hour: 15, items: ['croissant', 'fatayer'] },
  { hour: 16, items: ['maamoul', 'knafeh'] },
  { hour: 17, items: ['zaatar', 'muhammara'] },
  { hour: 18, items: ['kaak', 'taboon'] },
  { hour: 19, items: ['zaatar', 'cheese'] },
  { hour: 20, items: ['baklava', 'croissant'] },
];

/** Opening ranges in minutes after midnight, per weekday (0 = Sunday), as in the site schedule. */
export type Schedule = readonly (readonly (readonly [number, number])[])[];

export function openAt(schedule: Schedule, day: number, minute: number): boolean {
  return (schedule[day] ?? []).some(([from, to]) => minute >= from && minute < to);
}

/** Items coming out in the hour that contains `minute`. Nothing comes out while the oven is closed. */
export function currentBatch(minute: number, isOpen: (m: number) => boolean, plan: readonly Batch[] = BAKE_PLAN): readonly string[] {
  if (!isOpen(minute)) return [];
  const hour = Math.floor(minute / 60);
  return plan.find((b) => b.hour === hour)?.items ?? [];
}

/** The next planned batch that starts after the current hour and is inside opening hours today. */
export function nextBatch(minute: number, isOpen: (m: number) => boolean, plan: readonly Batch[] = BAKE_PLAN): Batch | null {
  const hour = Math.floor(minute / 60);
  return [...plan].sort((a, b) => a.hour - b.hour).find((b) => b.hour > hour && b.hour <= 23 && isOpen(b.hour * 60)) ?? null;
}

/** The first batch of the day, used for "tomorrow" messages. */
export function firstBatch(plan: readonly Batch[] = BAKE_PLAN): Batch | null {
  return [...plan].sort((a, b) => a.hour - b.hour)[0] ?? null;
}

export function hm(minute: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(minute / 60) % 24)}:${pad(minute % 60)}`;
}

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Weekday and minute of the day in Amman, for a given instant. Falls back to the device clock. */
export function ammanClock(now: Date): { day: number; minute: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Amman',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const day = WEEKDAYS[get('weekday')];
    const hour = parseInt(get('hour'), 10);
    const minute = parseInt(get('minute'), 10);
    if (day === undefined || Number.isNaN(hour) || Number.isNaN(minute)) throw new Error('bad parts');
    return { day, minute: (hour % 24) * 60 + minute };
  } catch {
    return { day: now.getDay(), minute: now.getHours() * 60 + now.getMinutes() };
  }
}
