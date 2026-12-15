// Menu search that forgives spelling in English and Arabic. Pure functions, no DOM.

export const MAX_QUERY = 40;

/**
 * Makes two spellings of the same word comparable: drops Arabic marks and tatweel, unifies
 * alef, ya, ta marbuta and hamza forms, drops apostrophes (ka'ak, ka’ak), folds Latin accents, lowercases.
 */
export function normalise(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/[ً-ْٰـ]/g, '')
    .replace(/\p{M}/gu, '')
    .replace(/['’‘ʼ`]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ؤ]/g, 'و')
    .replace(/[ئ]/g, 'ي')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Edit distance between two strings, counted in characters (so Arabic letters count as one each). */
export function distance(a: string, b: string): number {
  const x = Array.from(a);
  const y = Array.from(b);
  let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[y.length];
}

/** How many typing slips a word of this length may have: none for 1 to 2 letters, one for 3 to 4, two after that. */
export function allowance(word: string): number {
  const n = Array.from(word).length;
  return n <= 2 ? 0 : n <= 4 ? 1 : 2;
}

/** Score for one query word against one name word (lower is better), or null when they do not match. */
export function wordScore(q: string, t: string): number | null {
  if (t === q) return 0;
  if (t.startsWith(q)) return 1;
  if (q.length >= 3 && t.includes(q)) return 2;
  const d = distance(q, t);
  return d <= allowance(q) ? 3 + d : null;
}

/** Other names people type for a menu item, in English and Arabic (the menu names are matched too). */
export const ALIASES: Readonly<Record<string, readonly string[]>> = {
  zaatar: ['manousheh', 'manakish', 'thyme', 'منقوشة', 'مناقيش'],
  cheese: ['manousheh', 'manakish', 'منقوشة', 'مناقيش'],
  half: ['manousheh', 'منقوشة', 'نصف'],
  muhammara: ['manousheh', 'منقوشة'],
  kaak: ['kaek', 'sesame bread', 'كعك'],
  kaakEgg: ['kaek', 'sandwich', 'كعك'],
  taboon: ['tabun', 'bread', 'خبز'],
  fatayer: ['fatayir', 'fatira', 'spinach', 'فطيرة'],
  sambousek: ['sambusa', 'samosa', 'sambousa', 'سمبوسة', 'سمبوسك'],
  maamoul: ['mamoul', 'maamool', 'dates', 'معمول'],
  knafeh: ['kunafa', 'kanafeh', 'knafe', 'كنافة', 'كنافه'],
  baklava: ['baklawa', 'pistachio', 'بقلاوة', 'بقلاوه'],
  tea: ['chai', 'sage', 'شاي'],
  coffee: ['cardamom', 'arabic coffee', 'قهوة'],
  lemonade: ['lemonade', 'lemon', 'mint', 'juice', 'ليمونادة', 'عصير', 'عصير ليمون'],
};

export type Entry = { id: string; names: readonly string[] };

/**
 * Every word of the query must match some word of one of the entry's names. Returns the entries that match,
 * best first; ties keep the menu order.
 */
export function search(entries: readonly Entry[], query: string): { id: string; score: number }[] {
  const words = normalise(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  const hits: { id: string; score: number; order: number }[] = [];
  entries.forEach((e, order) => {
    const nameWords = e.names.flatMap((n) => normalise(n).split(' ').filter(Boolean));
    let total = 0;
    for (const w of words) {
      let best: number | null = null;
      for (const t of nameWords) {
        const s = wordScore(w, t);
        if (s !== null && (best === null || s < best)) best = s;
      }
      if (best === null) return;
      total += best;
    }
    hits.push({ id: e.id, score: total, order });
  });
  return hits.sort((a, b) => a.score - b.score || a.order - b.order).map(({ id, score }) => ({ id, score }));
}

export type QueryCheck = { ok: true; query: string } | { ok: false; reason: 'long' };

export function checkQuery(raw: string): QueryCheck {
  const q = raw.replace(/\s+/g, ' ').trim();
  if (Array.from(q).length > MAX_QUERY) return { ok: false, reason: 'long' };
  return { ok: true, query: q };
}
