import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOODS, MOOD_RULES, buildSpread, normaliseNumber, parseBudget, parsePeople, type Priced, type Rng } from '../src/features/surprise-me/logic';
import { en, ar } from '../src/features/surprise-me/strings';

const menu: Priced[] = [
  { id: 'zaatar', cat: 'manakeesh', price: 0.5 },
  { id: 'cheese', cat: 'manakeesh', price: 1.0 },
  { id: 'kaak', cat: 'kaak', price: 0.35 },
  { id: 'kaakEgg', cat: 'kaak', price: 1.25 },
  { id: 'fatayer', cat: 'pastries', price: 1.2 },
  { id: 'maamoul', cat: 'sweets', price: 2.5 },
  { id: 'tea', cat: 'drinks', price: 0.5 },
  { id: 'lemonade', cat: 'drinks', price: 1.25 },
];

/** A fixed-sequence random source, so a test always picks the same items. */
function seeded(seed: number): Rng {
  let x = seed;
  return () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
}

test('the spread never goes over the budget, and its total is the real menu price', () => {
  for (let seed = 1; seed <= 200; seed++) {
    for (const mood of MOODS) {
      const budgetFils = 1000 + ((seed * 977) % 19000);
      const s = buildSpread({ budgetFils, people: 1 + (seed % 10), mood, items: menu, rng: seeded(seed) });
      assert.ok(s.totalFils <= budgetFils, `over budget for seed ${seed}`);
      assert.equal(s.leftFils, budgetFils - s.totalFils);
      const check = s.lines.reduce((sum, l) => sum + Math.round((menu.find((m) => m.id === l.id)?.price ?? 0) * 1000) * l.qty, 0);
      assert.equal(check, s.totalFils, 'total must equal the menu prices of the lines');
    }
  }
});

test('the spread stays in the mood categories and near the people count', () => {
  for (const mood of MOODS) {
    const s = buildSpread({ budgetFils: 50000, people: 4, mood, items: menu, rng: seeded(7) });
    const allowed = MOOD_RULES[mood].cats;
    for (const l of s.lines) {
      const cat = menu.find((m) => m.id === l.id)?.cat ?? '';
      assert.ok(allowed.includes(cat), `${l.id} is not a ${mood} item`);
    }
    assert.equal(s.pieces, 4 * MOOD_RULES[mood].perPerson, 'a big budget reaches the target');
  }
});

test('lines are grouped, one per item, with no zero quantities', () => {
  const s = buildSpread({ budgetFils: 20000, people: 6, mood: 'hungry', items: menu, rng: seeded(3) });
  const ids = s.lines.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(s.lines.every((l) => l.qty >= 1));
  assert.equal(s.lines.reduce((n, l) => n + l.qty, 0), s.pieces);
});

test('a budget too small for any item gives an empty spread, not a broken one', () => {
  const s = buildSpread({ budgetFils: 300, people: 2, mood: 'classic', items: menu, rng: seeded(1) });
  assert.equal(s.pieces, 0);
  assert.deepEqual(s.lines, []);
  assert.equal(s.totalFils, 0);
  assert.equal(s.leftFils, 300);
});

test('a budget is read in JOD with up to three decimals', () => {
  assert.deepEqual(parseBudget('6'), { ok: true, value: 6000 });
  assert.deepEqual(parseBudget('7.5'), { ok: true, value: 7500 });
  assert.deepEqual(parseBudget(' 0.850 '), { ok: false, reason: 'range' });
  assert.deepEqual(parseBudget('1.005'), { ok: true, value: 1005 });
  assert.deepEqual(parseBudget('٦٫٥'), { ok: true, value: 6500 }, 'Arabic digits and decimal comma');
});

test('wrong budgets are named: empty, not a number, out of range', () => {
  assert.deepEqual(parseBudget(''), { ok: false, reason: 'empty' });
  assert.deepEqual(parseBudget('   '), { ok: false, reason: 'empty' });
  assert.deepEqual(parseBudget('abc'), { ok: false, reason: 'format' });
  assert.deepEqual(parseBudget('-3'), { ok: false, reason: 'format' });
  assert.deepEqual(parseBudget('1e3'), { ok: false, reason: 'format' });
  assert.deepEqual(parseBudget('6.12345'), { ok: false, reason: 'format' });
  assert.deepEqual(parseBudget('0'), { ok: false, reason: 'range' });
  assert.deepEqual(parseBudget('50.001'), { ok: false, reason: 'range' });
  assert.deepEqual(parseBudget('999999999'), { ok: false, reason: 'format' });
});

test('people is a whole number from 1 to 10', () => {
  assert.deepEqual(parsePeople('3'), { ok: true, value: 3 });
  assert.deepEqual(parsePeople('٣'), { ok: true, value: 3 });
  assert.deepEqual(parsePeople(''), { ok: false, reason: 'empty' });
  assert.deepEqual(parsePeople('2.5'), { ok: false, reason: 'format' });
  assert.deepEqual(parsePeople('two'), { ok: false, reason: 'format' });
  assert.deepEqual(parsePeople('0'), { ok: false, reason: 'range' });
  assert.deepEqual(parsePeople('11'), { ok: false, reason: 'range' });
  assert.deepEqual(parsePeople('1000'), { ok: false, reason: 'format' });
});

test('Arabic digits are read the same, and text is only trimmed', () => {
  assert.equal(normaliseNumber(' ٠٧،٥ '), '07.5');
  assert.equal(normaliseNumber('12'), '12');
});

test('English and Arabic copy have the same keys, and every mood has a label', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
  for (const m of MOODS) {
    assert.ok(en.moods[m] && ar.moods[m], `label for ${m}`);
  }
});

test('a spread never takes an item past the room left on its basket line', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const s = buildSpread({ budgetFils: 50000, people: 10, mood: 'hungry', items: menu, rng: seeded(seed), room: { zaatar: 0, cheese: 1, tea: 2 } });
    for (const l of s.lines) assert.ok(l.qty <= ({ zaatar: 0, cheese: 1, tea: 2 } as Record<string, number>)[l.id] || !['zaatar', 'cheese', 'tea'].includes(l.id), `${l.id} over room`);
    assert.ok(!s.lines.some((l) => l.id === 'zaatar'), 'an item with no room is left out');
  }
});

test('the shared basket rule counts only the line a suggestion adds to', async () => {
  const { usedByItem, roomByItem, firstOverRoom, loadBasket, LINE_MAX } = await import('../src/features/surprise-me/basket');
  const sizes = { zaatar: 'regular', kaak: '', tea: 'small' };
  const cart = [
    { id: 'zaatar', size: 'regular', extras: [], qty: 90 },
    { id: 'zaatar', size: 'large', extras: [], qty: 99 },
    { id: 'zaatar', size: 'regular', extras: ['oil'], qty: 99 },
    { id: 'kaak', size: '', extras: [], qty: 10 },
    { id: 'tea', size: 'large', extras: [], qty: 50 },
  ];
  assert.deepEqual(usedByItem(cart, sizes), { zaatar: 90, kaak: 10 });
  const room = roomByItem(cart, sizes, ['zaatar', 'kaak', 'tea']);
  assert.deepEqual(room, { zaatar: LINE_MAX - 90, kaak: LINE_MAX - 10, tea: LINE_MAX });
  assert.equal(firstOverRoom([{ id: 'kaak', qty: 5 }, { id: 'zaatar', qty: 10 }], room), 'zaatar');
  assert.equal(firstOverRoom([{ id: 'zaatar', qty: 9 }], room), null);
  assert.deepEqual(usedByItem('junk', sizes), {});
  assert.equal(loadBasket(() => '{not json'), null);
  assert.equal(loadBasket(() => { throw new Error('blocked'); }), null);
});
