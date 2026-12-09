import { en, ru, plurals, type PluralKey, type StringKey } from './strings';

// UI language. Picked once per page load from localStorage (default: English);
// setLang() saves the choice and reloads, so content and UI switch together.
export type Lang = 'en' | 'ru';
export const LANGS: Lang[] = ['en', 'ru'];
const KEY = 'pmpath:lang';

function initial(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'ru') return v;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export const lang: Lang = initial();

export function setLang(next: Lang) {
  if (next === lang) return;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* ignore */
  }
  window.location.reload();
}

if (typeof document !== 'undefined') document.documentElement.lang = lang;

// ------------------------------------------------------------------ strings

const dict: Record<StringKey, string> = lang === 'ru' ? ru : en;
export const locale = lang === 'ru' ? 'ru-RU' : 'en-US';

/** Interface string for the current language; `{name}` placeholders are filled from vars. */
export function t(key: StringKey, vars?: Record<string, string | number>): string {
  const s = dict[key] ?? en[key] ?? key;
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(typeof vars[k] === 'number' ? num(vars[k] as number) : vars[k]) : m));
}

/** A number formatted for the current language (1,200 / 1 200; 3.5 / 3,5). */
export function num(n: number, opts?: Intl.NumberFormatOptions): string {
  return n.toLocaleString(locale, opts);
}

/** The word that goes with a count: 1 lesson / 2 lessons; 1 урок / 2 урока / 5 уроков. */
export function plural(n: number, key: PluralKey): string {
  if (lang === 'ru') {
    const f = plurals.ru[key];
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (!Number.isInteger(n)) return f[1];
    if (a > 10 && a < 20) return f[2];
    if (b === 1) return f[0];
    if (b >= 2 && b <= 4) return f[1];
    return f[2];
  }
  const f = plurals.en[key];
  return n === 1 ? f[0] : f[1];
}

/** Count and word together: "5 lessons", "5 уроков". */
export const count = (n: number, key: PluralKey) => `${num(n)} ${plural(n, key)}`;
