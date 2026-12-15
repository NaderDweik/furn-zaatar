// Theme choice for the night oven. Pure functions, no DOM.
// Nothing stored: follow the device setting. Stored "night" or "day": that wins.

export type Theme = 'night' | 'day';

export const THEME_KEY = 'furn-zaatar:theme';

/** Only the two known values count; anything else is treated as "nothing stored". */
export function parseTheme(raw: unknown): Theme | null {
  return raw === 'night' || raw === 'day' ? raw : null;
}

export function resolveTheme(stored: Theme | null, systemPrefersDark: boolean): Theme {
  return stored ?? (systemPrefersDark ? 'night' : 'day');
}

export function otherTheme(current: Theme): Theme {
  return current === 'night' ? 'day' : 'night';
}
