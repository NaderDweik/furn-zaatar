import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ammanParts, clock, countdown, fajrOn, hijriMonth, iftarOn, isRamadan, nextIftar, nextStopEating, scheduleAt, stopEatingOn, sunsetOn, TRAYS, trayFils, TZ } from '../src/features/ramadan-mode/logic';
import { en, ar } from '../src/features/ramadan-mode/strings';

const minutesOf = (d: Date) => {
  const p = ammanParts(d);
  return p.h * 60 + p.min;
};

test('Amman time is read in Amman, not UTC, across midnight', () => {
  // 22:30 UTC on 31 Dec is 01:30 on 1 Jan in Amman (UTC+3)
  const p = ammanParts(new Date('2026-12-31T22:30:00Z'));
  assert.deepEqual([p.y, p.m, p.day, p.h, p.min], [2027, 1, 1, 1, 30]);
  assert.equal(TZ, 'Asia/Amman');
});

test('sunset in Amman is in the right part of the day for each season', () => {
  const equinox = minutesOf(sunsetOn(2026, 3, 20));
  assert.ok(equinox >= 18 * 60 + 30 && equinox <= 19 * 60, `equinox sunset ${equinox}`);
  const june = minutesOf(sunsetOn(2026, 6, 21));
  assert.ok(june >= 19 * 60 + 30 && june <= 19 * 60 + 55, `june sunset ${june}`);
  const december = minutesOf(sunsetOn(2026, 12, 21));
  assert.ok(december >= 17 * 60 + 20 && december <= 17 * 60 + 50, `december sunset ${december}`);
});

test('fajr comes before sunset, and in the early morning, on every date tested', () => {
  for (const [m, d] of [[1, 15], [3, 20], [6, 21], [9, 23], [12, 21]]) {
    const fajr = minutesOf(fajrOn(2026, m, d));
    const sunset = minutesOf(sunsetOn(2026, m, d));
    assert.ok(fajr < sunset, `fajr ${fajr} before sunset ${sunset} on ${m}/${d}`);
    assert.ok(fajr > 2 * 60 && fajr < 6 * 60 + 30, `fajr ${fajr} is in the early morning on ${m}/${d}`);
  }
});

test('the next sunset is in the future, and after today it moves to tomorrow', () => {
  const morning = new Date('2026-03-20T06:00:00Z');
  assert.ok(nextIftar(morning).getTime() > morning.getTime());
  const late = new Date(iftarOn(2026, 3, 20).getTime() + 60_000);
  const next = nextIftar(late);
  assert.ok(next.getTime() - late.getTime() > 20 * 3600_000, 'tomorrow, not seconds later');
  assert.ok(next.getTime() - late.getTime() < 26 * 3600_000);
  assert.ok(nextStopEating(late).getTime() > late.getTime());
});

test('countdown rounds up to the minute and is never negative', () => {
  const t = new Date('2026-03-20T15:00:00Z');
  assert.deepEqual(countdown(t, new Date(t.getTime() + (2 * 60 + 14) * 60000)), { h: 2, m: 14 });
  assert.deepEqual(countdown(t, new Date(t.getTime() + 30_000)), { h: 0, m: 1 }, 'half a minute shows as one minute');
  assert.deepEqual(countdown(t, new Date(t.getTime() - 60_000)), { h: 0, m: 0 });
});

test('Ramadan is detected by the Hijri month, in Amman', () => {
  assert.equal(hijriMonth(new Date('2026-03-01T12:00:00Z')), 9);
  assert.equal(isRamadan(new Date('2026-03-01T12:00:00Z')), true);
  assert.equal(isRamadan(new Date('2026-12-15T12:00:00Z')), false);
  assert.equal(isRamadan(new Date('2027-02-20T12:00:00Z')), true);
});

test('clock times are shown with Latin digits, 24-hour', () => {
  assert.equal(clock(new Date('2026-03-20T15:05:00Z')), '18:05');
});

test('a tray is priced from the menu prices, line by line', () => {
  const price = new Map([['zaatar', 0.5], ['cheese', 1], ['fatayer', 1.2], ['tea', 0.5], ['kaakEgg', 1.25], ['kaak', 0.35], ['knafeh', 1.75], ['maamoul', 2.5], ['coffee', 0.75]]);
  const iftar = TRAYS.find((t) => t.id === 'iftar');
  assert.ok(iftar);
  assert.equal(trayFils(iftar, price), 2 * 500 + 2 * 1000 + 2 * 1200 + 4 * 500);
  for (const t of TRAYS) assert.ok(trayFils(t, price) > 0, t.id);
  assert.equal(trayFils({ id: 'iftar', lines: [{ id: 'unknown', qty: 3 }] }, price), 0, 'an unknown item prices at nothing and is never guessed');
});

test('English and Arabic copy have the same keys', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
  for (const t of TRAYS) assert.ok(en.trays[t.id] && ar.trays[t.id], t.id);
});

test('shown iftar is never earlier than the published Amman maghrib, and the stop time never later than published fajr', () => {
  // Published Amman timetable for Ramadan 2027 (Ministry of Awqaf method), as listed by halaltrip.com
  const published: [number, number, string, string][] = [
    [2, 8, '06:02', '18:16'],
    [2, 9, '06:01', '18:17'],
    [2, 12, '05:59', '18:20'],
    [3, 8, '05:35', '18:38'],
  ];
  const mins = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
  for (const [m, d, fajr, maghrib] of published) {
    assert.ok(minutesOf(iftarOn(2027, m, d)) >= mins(maghrib), `iftar ${clock(iftarOn(2027, m, d))} vs ${maghrib} on ${m}/${d}`);
    assert.ok(minutesOf(iftarOn(2027, m, d)) - mins(maghrib) <= 6, 'and not far later');
    assert.ok(minutesOf(stopEatingOn(2027, m, d)) <= mins(fajr), `stop ${clock(stopEatingOn(2027, m, d))} vs fajr ${fajr} on ${m}/${d}`);
  }
});

test('Hijri month detection at the first and last day of Ramadan 2027 (Umm al-Qura)', () => {
  assert.equal(isRamadan(new Date('2027-02-07T12:00:00Z')), false, 'the day before');
  assert.equal(isRamadan(new Date('2027-02-08T01:00:00Z')), true, 'first day');
  assert.equal(isRamadan(new Date('2027-03-08T12:00:00Z')), true, 'last day');
  assert.equal(isRamadan(new Date('2027-03-09T12:00:00Z')), false, 'the day after');
});

test('outside Ramadan the page promises no iftar and no suhoor time', () => {
  const s = scheduleAt(new Date('2026-12-15T12:00:00Z'));
  assert.equal(s.ramadanNow, false);
  assert.equal(s.iftar, null);
  assert.equal(s.stop, null);
});

test('inside Ramadan the schedule has an iftar after now and a stop time before fajr', () => {
  const now = new Date('2027-02-20T10:00:00Z');
  const s = scheduleAt(now);
  assert.equal(s.ramadanNow, true);
  assert.ok(s.iftar && s.iftar.getTime() > now.getTime());
  assert.ok(s.stop && s.stop.getTime() < s.fajr.getTime());
  assert.match(s.oven, /^\d\d:\d\d$/);
});

test('the evening before Ramadan shows suhoor only, and the last evening shows no more iftar', () => {
  const eve = scheduleAt(new Date('2027-02-07T12:00:00Z'));
  assert.equal(eve.iftar, null, 'the 7 Feb evening meal is not a fast-breaking meal yet');
  assert.ok(eve.stop, 'but the dawn of 8 Feb starts the first fast');
  const last = scheduleAt(new Date('2027-03-08T18:00:00Z'));
  assert.equal(last.iftar, null, 'iftar of 9 March is Eid');
  assert.equal(last.stop, null);
});

test('the copy never tells anyone to break the fast by the page, and points to the adhan', () => {
  for (const c of [en, ar]) {
    assert.ok(/adhan|أذان/.test(c.estimate));
    assert.ok(/adhan|الأذان/.test(c.iftarSoon));
  }
  assert.ok(/approximate/i.test(en.estimate) && /تقريبية/.test(ar.estimate));
});
