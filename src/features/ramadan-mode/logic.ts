// Ramadan schedule: iftar and fajr times for Amman, whether it is Ramadan now, and the trays. Pure functions, no DOM.
// Sun times come from the sun's position (NOAA-style formulas), so they are estimates, not published prayer times.
// Checked against a published Amman timetable for Ramadan 2027: the raw sunset was 1 to 2 minutes before the published
// maghrib, so iftar is shown a few minutes AFTER sunset and the stop-eating time a few minutes BEFORE fajr.
// Nobody should break the fast on this page's word: the local adhan decides.
// Calendar days are read in Amman time, never with toISOString().

export const TZ = 'Asia/Amman';
export const LAT = 31.95;
export const LON = 35.93;
/** Safety margins in minutes, so the estimate is never earlier than the adhan or later than fajr */
export const IFTAR_MARGIN_MIN = 4;
export const FAJR_MARGIN_MIN = 4;
/** The oven is lit at 04:30, or 45 minutes before the stop-eating time when that is earlier (Ramadan in summer) */
const OVEN_DEFAULT_MIN = 4 * 60 + 30;
const OVEN_BEFORE_STOP_MIN = 45;
const RAMADAN_MONTH = 9;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Calendar date and clock time of an instant, as seen in Amman. */
export function ammanParts(at: Date): { y: number; m: number; day: number; h: number; min: number } {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const v = Object.fromEntries(f.formatToParts(at).map((p) => [p.type, p.value]));
  return { y: Number(v.year), m: Number(v.month), day: Number(v.day), h: Number(v.hour), min: Number(v.minute) };
}

/** The Hijri month number for an instant, using the Umm al-Qura calendar, in Amman time. */
export function hijriMonth(at: Date): number {
  const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: TZ, month: 'numeric' });
  return Number(f.formatToParts(at).find((p) => p.type === 'month')?.value);
}

export function isRamadan(at: Date): boolean {
  return hijriMonth(at) === RAMADAN_MONTH;
}

/**
 * An instant (ms) for a given Amman clock time on an Amman calendar day. The sun's angle sets the time:
 * zenith 90.833 degrees for sunset, 108 degrees (18 below the horizon) for fajr.
 */
function sunInstant(y: number, m: number, day: number, zenith: number, morning: boolean): number {
  // noon of that day in UTC, for the sun's declination and equation of time
  const noon = Date.UTC(y, m - 1, day, 12);
  const n = Math.floor((noon - Date.UTC(y, 0, 1)) / 86400000) + 1;
  const g = ((2 * Math.PI) / 365) * (n - 1);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const cosH = Math.cos(rad(zenith)) / (Math.cos(rad(LAT)) * Math.cos(decl)) - Math.tan(rad(LAT)) * Math.tan(decl);
  const h = deg(Math.acos(Math.min(1, Math.max(-1, cosH))));
  const solarNoonMin = 720 - 4 * LON - eqTime; // minutes after UTC midnight
  const minutes = morning ? solarNoonMin - 4 * h : solarNoonMin + 4 * h;
  return noon - 12 * 3600000 + Math.round(minutes * 60000);
}

export function sunsetOn(y: number, m: number, day: number): Date {
  return new Date(sunInstant(y, m, day, 90.833, false));
}

export function fajrOn(y: number, m: number, day: number): Date {
  return new Date(sunInstant(y, m, day, 108, true));
}

/** Iftar as shown: sunset plus a safety margin. The adhan is what counts. */
export function iftarOn(y: number, m: number, day: number): Date {
  return new Date(sunsetOn(y, m, day).getTime() + IFTAR_MARGIN_MIN * 60000);
}

/** The time to stop eating as shown: fajr minus a safety margin. */
export function stopEatingOn(y: number, m: number, day: number): Date {
  return new Date(fajrOn(y, m, day).getTime() - FAJR_MARGIN_MIN * 60000);
}

/** When the oven is lit on that day, as an Amman clock time in minutes after midnight. */
export function ovenLitMin(y: number, m: number, day: number): number {
  const p = ammanParts(stopEatingOn(y, m, day));
  return Math.min(OVEN_DEFAULT_MIN, p.h * 60 + p.min - OVEN_BEFORE_STOP_MIN);
}

/** The next iftar after `now` (today in Amman while it is still ahead, otherwise tomorrow). */
export function nextIftar(now: Date): Date {
  return nextOf(now, iftarOn);
}

export function nextStopEating(now: Date): Date {
  return nextOf(now, stopEatingOn);
}

function nextOf(now: Date, f: (y: number, m: number, day: number) => Date): Date {
  const p = ammanParts(now);
  const today = f(p.y, p.m, p.day);
  if (today.getTime() > now.getTime()) return today;
  const tomorrow = new Date(Date.UTC(p.y, p.m - 1, p.day + 1, 12));
  return f(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate());
}

export type Schedule = {
  /** It is Ramadan in Amman at this instant */
  ramadanNow: boolean;
  /** The next iftar, only when that evening belongs to a Ramadan fast */
  iftar: Date | null;
  /** The next stop-eating time, only when that dawn starts a Ramadan fast */
  stop: Date | null;
  fajr: Date;
  /** Oven-lit time for that morning, "HH:MM" */
  oven: string;
};

/**
 * What the page shows at `now`. Outside Ramadan nothing is promised: iftar and stop times are null.
 * On the evening before the first day only suhoor shows; after the last iftar only the closing text shows.
 */
export function scheduleAt(now: Date): Schedule {
  const iftar = nextIftar(now);
  const stop = nextStopEating(now);
  const p = ammanParts(stop);
  const min = ovenLitMin(p.y, p.m, p.day);
  const oven = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
  return {
    ramadanNow: isRamadan(now),
    iftar: isRamadan(iftar) ? iftar : null,
    stop: isRamadan(stop) ? stop : null,
    fajr: new Date(stop.getTime() + FAJR_MARGIN_MIN * 60000),
    oven,
  };
}

/** Whole hours and minutes left until `to`, rounded up to the minute. Never negative. */
export function countdown(from: Date, to: Date): { h: number; m: number } {
  const mins = Math.max(0, Math.ceil((to.getTime() - from.getTime()) / 60000));
  return { h: Math.floor(mins / 60), m: mins % 60 };
}

/** A clock time in Amman, 24-hour, with Latin digits (the site keeps digits Latin in both languages). */
export function clock(at: Date): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);
}

export type Tray = { id: 'iftar' | 'suhoor' | 'sweet'; lines: readonly { id: string; qty: number }[] };

/** Ramadan trays are groups of ordinary menu items. Each line is priced by the basket, not by a tray price. */
export const TRAYS: readonly Tray[] = [
  {
    id: 'iftar',
    lines: [
      { id: 'zaatar', qty: 2 },
      { id: 'cheese', qty: 2 },
      { id: 'fatayer', qty: 2 },
      { id: 'tea', qty: 4 },
    ],
  },
  {
    id: 'suhoor',
    lines: [
      { id: 'kaakEgg', qty: 2 },
      { id: 'kaak', qty: 2 },
      { id: 'tea', qty: 2 },
    ],
  },
  {
    id: 'sweet',
    lines: [
      { id: 'knafeh', qty: 1 },
      { id: 'maamoul', qty: 2 },
      { id: 'coffee', qty: 2 },
    ],
  },
];

/** The menu price of a tray in fils, from the same menu prices the basket uses. */
export function trayFils(tray: Tray, price: ReadonlyMap<string, number>): number {
  return tray.lines.reduce((sum, l) => sum + Math.round((price.get(l.id) ?? 0) * 1000) * l.qty, 0);
}
