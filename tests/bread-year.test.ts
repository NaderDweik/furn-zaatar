import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_DAYS, addDay, cleanDays, dayKey, fridaysOfYear, isDayKey, recapFor, sampleFridays, SAMPLE_FAVS, yearChoices } from '../src/features/bread-year/logic';
import { en, ar } from '../src/features/bread-year/strings';

test('a day key is the local calendar day, and only real dates pass', () => {
  assert.equal(dayKey(new Date(2026, 11, 18, 0, 30)), '2026-12-18', 'just after midnight stays on the same day');
  assert.equal(isDayKey('2026-12-18'), true);
  assert.equal(isDayKey('2026-02-30'), false, 'no such day');
  assert.equal(isDayKey('2026-1-05'), false);
  assert.equal(isDayKey('18/12/2026'), false);
  assert.equal(isDayKey(20261218), false);
});

test('stored order days are cleaned: real days only, no repeats, the newest kept', () => {
  assert.deepEqual(cleanDays(['2026-12-25', '2026-12-18', '2026-12-18', 'junk', 5, '2026-02-30']), ['2026-12-18', '2026-12-25']);
  assert.deepEqual(cleanDays({ not: 'a list' }), []);
  const many = Array.from({ length: MAX_DAYS + 10 }, (_, i) => dayKey(new Date(2000, 0, 1 + i)));
  const kept = cleanDays(many);
  assert.equal(kept.length, MAX_DAYS);
  assert.equal(kept[kept.length - 1], many[many.length - 1]);
  assert.deepEqual(addDay(['2026-12-18'], '2026-12-18'), ['2026-12-18'], 'adding a day twice keeps one');
  assert.deepEqual(addDay(['2026-12-25'], 'nope'), ['2026-12-25'], 'a bad day is ignored');
});

test('every Friday of the year is listed, in order', () => {
  const f26 = fridaysOfYear(2026);
  assert.equal(f26.length, 52);
  assert.equal(f26[0], '2026-01-02');
  assert.equal(f26[51], '2026-12-25');
  assert.equal(fridaysOfYear(2027).length, 53, '1 January 2027 is a Friday');
  assert.ok(f26.every((d, i) => i === 0 || d > f26[i - 1]));
});

test('the recap counts only the Fridays of the year asked for', () => {
  const days = ['2026-12-18', '2026-12-17', '2025-12-19', '2026-01-02'];
  const r = recapFor(2026, days, ['zaatar']);
  assert.equal(r.sample, false);
  assert.deepEqual(r.fridays, ['2026-01-02', '2026-12-18']);
  assert.deepEqual(r.favs, ['zaatar']);
});

test('with nothing saved for the year the recap is a labelled sample, never a silent fake', () => {
  const r = recapFor(2025, ['2026-12-18'], []);
  assert.equal(r.sample, true);
  assert.deepEqual(r.favs, [...SAMPLE_FAVS]);
  assert.deepEqual(r.fridays, sampleFridays(2025));
  assert.ok(r.fridays.every((d) => d.startsWith('2025-')));
});

test('favourites alone make a real recap, with no Fridays', () => {
  const r = recapFor(2026, [], ['cheese']);
  assert.equal(r.sample, false);
  assert.deepEqual(r.fridays, []);
  assert.deepEqual(r.favs, ['cheese']);
});

test('the card works for this year and the one before', () => {
  assert.deepEqual(yearChoices(new Date(2026, 11, 15)), [2026, 2025]);
});

test('every string key exists in both languages', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
});
