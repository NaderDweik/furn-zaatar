import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowance, checkQuery, distance, MAX_QUERY, normalise, search, wordScore, type Entry } from '../src/features/menu-search/logic';

const menu: Entry[] = [
  { id: 'zaatar', names: ['Zaatar & olive oil', 'زعتر وزيت'] },
  { id: 'cheese', names: ['Akkawi cheese', 'أكاوي'] },
  { id: 'muhammara', names: ['Muhammara & walnut', 'محمّرة بالجوز'] },
  { id: 'kaak', names: ['Sesame ka’ak', 'كعكة بسمسم'] },
  { id: 'fatayer', names: ['Spinach fatayer', 'فطاير سبانخ'] },
  { id: 'knafeh', names: ['Nabulsi knafeh slice', 'كنافة نابلسية'] },
  { id: 'baklava', names: ['Pistachio baklava', 'بقلاوة فستق'] },
  { id: 'tea', names: ['Sage tea', 'شاي بالميرمية'] },
];
const ids = (q: string) => search(menu, q).map((h) => h.id);

test('Arabic marks, alef and ta marbuta forms are treated as the same word', () => {
  assert.equal(normalise('مَحمّرة'), normalise('محمرة'));
  assert.equal(normalise('كنافه'), normalise('كنافة'));
  assert.equal(normalise('أكاوي'), normalise('اكاوي'));
  assert.equal(normalise('ـــبقلاوة'), 'بقلاوه');
});

test('apostrophes and accents do not change the word', () => {
  assert.equal(normalise('ka’ak'), normalise('kaak'));
  assert.equal(normalise("Ka'ak"), 'kaak');
  assert.equal(normalise('Crème'), 'creme');
});

test('a typo in English still finds the dish', () => {
  assert.equal(ids('zaatr')[0], 'zaatar');
  assert.equal(ids('knafe')[0], 'knafeh');
  assert.equal(ids('kanafeh')[0], 'knafeh');
  assert.equal(ids('baklawa')[0], 'baklava');
  assert.equal(ids('muhamara')[0], 'muhammara');
});

test('a typo in Arabic still finds the dish', () => {
  assert.equal(ids('زعتير')[0], 'zaatar');
  assert.equal(ids('كنافه')[0], 'knafeh');
  assert.equal(ids('مخمرة')[0], 'muhammara');
  assert.equal(ids('بقلاوة')[0], 'baklava');
});

test('a name in the other language still finds the dish', () => {
  assert.equal(ids('زعتر')[0], 'zaatar');
  assert.equal(ids('tea')[0], 'tea');
});

test('every word of a two-word search must match', () => {
  assert.deepEqual(ids('olive oil'), ['zaatar']);
  assert.deepEqual(ids('olive cheese'), [], 'the words are in different dishes');
});

test('exact and prefix matches rank above typo matches', () => {
  const r = search(menu, 'tea');
  assert.equal(r[0].id, 'tea');
  const fuzzy = search(menu, 'chese');
  assert.equal(fuzzy[0].id, 'cheese');
  assert.ok(fuzzy[0].score > 1);
});

test('short words must be spelled right: a two-letter query is not guessed', () => {
  assert.equal(allowance('ta'), 0);
  assert.equal(wordScore('te', 'tea'), 1, 'a prefix still counts');
  assert.equal(wordScore('ta', 'tea'), null, 'one slip in two letters is not forgiven');
  assert.equal(wordScore('to', 'tea'), null);
});

test('empty, symbol-only and unmatched searches give nothing', () => {
  assert.deepEqual(search(menu, ''), []);
  assert.deepEqual(search(menu, '   '), []);
  assert.deepEqual(search(menu, '!!!'), []);
  assert.deepEqual(search(menu, 'pizza'), []);
});

test('distance counts Arabic letters one at a time', () => {
  assert.equal(distance('زعتر', 'زعتير'), 1);
  assert.equal(distance('', 'abc'), 3);
  assert.equal(distance('same', 'same'), 0);
});

test('query length is capped and spaces are tidied', () => {
  assert.deepEqual(checkQuery('  zaatar   oil  '), { ok: true, query: 'zaatar oil' });
  assert.deepEqual(checkQuery('x'.repeat(MAX_QUERY + 1)), { ok: false, reason: 'long' });
  assert.equal(checkQuery('x'.repeat(MAX_QUERY)).ok, true);
});

test('Arabic spellings with different alef, ya, ta marbuta, diacritics and the article all find the item', async () => {
  const { ALIASES } = await import('../src/features/menu-search/logic');
  const entries = [
    { id: 'cheese', names: ['Akkawi cheese', 'منقوشة جبنة عكاوي', ...(ALIASES.cheese ?? [])] },
    { id: 'knafeh', names: ['Knafeh', 'قطعة كنافة نابلسية', ...(ALIASES.knafeh ?? [])] },
    { id: 'lemonade', names: ['Lemon and mint', 'ليمون ونعنع', ...(ALIASES.lemonade ?? [])] },
  ];
  for (const q of ['جبنه', 'جُبْنَة', 'الجبنة', 'عكاوى', 'عَكّاوي', 'كنافه', 'الكنافة', 'كـنـافة', 'kunafa']) {
    assert.ok(search(entries, q).length > 0, q);
  }
  assert.equal(search(entries, 'كنافة')[0].id, 'knafeh');
  assert.equal(search(entries, 'lemonade')[0].id, 'lemonade');
  assert.equal(search(entries, 'ليمونادة')[0].id, 'lemonade');
  assert.deepEqual(search(entries, 'سوشي'), []);
});
