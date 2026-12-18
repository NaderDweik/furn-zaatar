import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_PEOPLE,
  MAX_QTY,
  addPerson,
  checkName,
  cleanStored,
  qtyOf,
  removePerson,
  setQty,
  splitEvenly,
  summarise,
} from '../src/features/group-order/logic';
import { en, ar } from '../src/features/group-order/strings';

const prices = [
  { id: 'zaatar', price: 0.5 },
  { id: 'cheese', price: 1.0 },
  { id: 'tea', price: 0.5 },
];
const known = prices.map((p) => p.id);

test('names are tidied, and empty, too long or symbol-only names are refused', () => {
  assert.deepEqual(checkName('   Sara    Khalil  '), { ok: true, name: 'Sara Khalil' });
  assert.deepEqual(checkName('   '), { ok: false, reason: 'empty' });
  assert.deepEqual(checkName('a'.repeat(21)), { ok: false, reason: 'long' });
  assert.deepEqual(checkName('!!! --- ...'), { ok: false, reason: 'symbols' });
  assert.equal(checkName('ليلى').ok, true, 'Arabic names are accepted');
  assert.equal(checkName('a'.repeat(20)).ok, true, 'exactly the limit is fine');
});

test('a group stops at the maximum number of people', () => {
  let people: { id: string; name: string }[] = [];
  for (let i = 0; i < MAX_PEOPLE + 3; i++) people = addPerson(people, `P${i}`, `id${i}`);
  assert.equal(people.length, MAX_PEOPLE);
});

test('removing a person also removes their picks, and leaves the others alone', () => {
  let picks = setQty({}, 'a', 'zaatar', 2);
  picks = setQty(picks, 'b', 'cheese', 1);
  const out = removePerson([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], picks, 'a');
  assert.deepEqual(out.people, [{ id: 'b', name: 'B' }]);
  assert.deepEqual(out.picks, { b: { cheese: 1 } });
});

test('quantities are whole numbers within the limit, and zero clears the line', () => {
  assert.equal(qtyOf(setQty({}, 'a', 'tea', 3.9), 'a', 'tea'), 3);
  assert.equal(qtyOf(setQty({}, 'a', 'tea', 999), 'a', 'tea'), MAX_QTY);
  assert.equal(qtyOf(setQty({}, 'a', 'tea', -4), 'a', 'tea'), 0);
  assert.deepEqual(setQty(setQty({}, 'a', 'tea', 2), 'a', 'tea', 0), {});
  assert.equal(qtyOf(setQty({}, 'a', 'tea', Number.NaN), 'a', 'tea'), 0);
});

test('splitting an amount gives shares that add back to the exact total', () => {
  assert.deepEqual(splitEvenly(1000, 3), [334, 333, 333]);
  assert.equal(splitEvenly(1000, 3).reduce((s, x) => s + x, 0), 1000);
  assert.deepEqual(splitEvenly(0, 4), [0, 0, 0, 0]);
  assert.deepEqual(splitEvenly(500, 0), []);
});

test('each person pays for their own picks, and the total is the sum with no float drift', () => {
  const people = [
    { id: 'a', name: 'A' },
    { id: 'b', name: 'B' },
  ];
  let picks = setQty({}, 'a', 'zaatar', 3); // 1.5
  picks = setQty(picks, 'a', 'tea', 1); // +0.5 => 2.0
  picks = setQty(picks, 'b', 'cheese', 1); // 1.0
  const s = summarise(people, picks, prices);
  assert.equal(s.rows[0].subtotalFils, 2000);
  assert.equal(s.rows[1].subtotalFils, 1000);
  assert.equal(s.total, 3);
  assert.equal(s.totalFils, 3000);
});

test('a picked item that is not on the menu is ignored in the summary', () => {
  const picks = { a: { mystery: 4, tea: 1 } };
  const s = summarise([{ id: 'a', name: 'A' }], picks, prices);
  assert.deepEqual(s.rows[0].lines.map((l) => l.id), ['tea']);
  assert.equal(s.total, 0.5);
});

test('stored data is cleaned: bad names, duplicate ids, unknown items and people with no name are dropped', () => {
  const raw = {
    people: [
      { id: 'a', name: 'Sara' },
      { id: 'a', name: 'Sara again' },
      { id: 'b', name: '   ' },
      { id: 'c', name: '<img src=x>' },
      { id: 7, name: 'Number id' },
      null,
    ],
    picks: {
      a: { tea: 2, zaatar: 'lots', ghost: 1, cheese: 99 },
      b: { tea: 1 },
      zz: { tea: 1 },
    },
  };
  const out = cleanStored(raw, known);
  assert.deepEqual(out.people.map((p) => p.id), ['a', 'c']);
  assert.equal(out.people[1].name, '<img src=x>', 'names are kept as text, escaping happens on output');
  assert.deepEqual(out.picks, { a: { tea: 2, cheese: MAX_QTY } });
});

test('garbage in storage gives an empty group', () => {
  for (const raw of [null, 'x', 42, [], { people: 'nope', picks: [] }]) {
    assert.deepEqual(cleanStored(raw, known), { people: [], picks: {} });
  }
});

test('Arabic copy has the same keys as English', () => {
  const keys = (v: unknown, at = ''): string[] =>
    v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => keys(x, `${at}.${k}`)) : [at];
  assert.deepEqual(keys(ar).sort(), keys(en).sort());
});
