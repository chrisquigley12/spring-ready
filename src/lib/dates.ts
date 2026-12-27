/** Calendar days are 'YYYY-MM-DD' strings in local time. Arithmetic runs in UTC, so DST can't shift a day. */
export type Iso = string;

const pad = (n: number) => String(n).padStart(2, '0');
export const isoOf = (d: Date): Iso => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const isIso = (s: unknown): s is Iso =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(Date.parse(s)).toISOString().startsWith(s);

export const addDays = (iso: Iso, n: number): Iso => new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10);
/** Whole days from a to b. */
export const daysBetween = (a: Iso, b: Iso): number => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export const isSunday = (iso: Iso) => new Date(iso).getUTCDay() === 0;

const fmt = (opts: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' });
  return (iso: Iso) => f.format(new Date(iso));
};
export const longDate = fmt({ weekday: 'long', month: 'long', day: 'numeric' });
export const shortDate = fmt({ month: 'short', day: 'numeric' });
export const dateWithYear = fmt({ month: 'short', day: 'numeric', year: 'numeric' });
export const weekdayShort = fmt({ weekday: 'short' });

export const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
/** 95 -> "1 h 35 min" */
export const minutesText = (min: number) => {
  const m = Math.round(min), h = Math.floor(m / 60), r = m % 60;
  return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`;
};
/** Seconds as 4:05 or 1:04:05. */
export const clock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
};
