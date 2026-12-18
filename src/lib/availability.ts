// Availability data + helpers (no backend yet).

/** Minutes from midnight. */
export type Range = { s: number; e: number };
export type Day = { name: string; enabled: boolean; ranges: Range[] };

const h = (hours: number) => hours * 60;

export const initialDays: Day[] = [
  { name: "Monday", enabled: true, ranges: [{ s: h(10), e: h(13) }, { s: h(15), e: h(18) }] },
  { name: "Tuesday", enabled: true, ranges: [{ s: h(10), e: h(13) }, { s: h(14), e: h(18) }] },
  { name: "Wednesday", enabled: true, ranges: [{ s: h(10), e: h(18) }] },
  { name: "Thursday", enabled: true, ranges: [{ s: h(11), e: h(13) }, { s: h(14), e: h(18) }] },
  { name: "Friday", enabled: true, ranges: [{ s: h(10), e: h(16) }] },
  { name: "Saturday", enabled: true, ranges: [{ s: h(11), e: h(14) }] },
  { name: "Sunday", enabled: false, ranges: [] },
];

export function fmtTime(m: number, withPeriod = true) {
  const h24 = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  const period = h24 >= 12 ? "PM" : "AM";
  return `${h24 % 12 || 12}:${mm}${withPeriod ? ` ${period}` : ""}`;
}

/** "3:00 – 6:00 PM" when both ends share AM/PM, otherwise "10:00 AM – 1:00 PM". */
export function fmtRange(r: Range) {
  const samePeriod = r.s >= 720 === r.e >= 720;
  return `${fmtTime(r.s, !samePeriod)} – ${fmtTime(r.e)}`;
}

export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => i * 30);

/** A time that already sits inside (or touches) one of the day's ranges. */
export const isInUse = (ranges: Range[], t: number) => ranges.some((r) => t >= r.s && t <= r.e);

export const sameRanges = (a: Range[], b: Range[]) =>
  a.length === b.length && a.every((r, i) => r.s === b[i].s && r.e === b[i].e);

/** Suggested range for "+": an hour after the last one, two hours long. */
export function nextFreeRange(ranges: Range[]): Range {
  const last = ranges[ranges.length - 1];
  const s = Math.min(last ? last.e + 60 : h(9), h(23));
  return { s, e: Math.min(s + 120, h(23) + 30) };
}

// ---- Unavailable days ----

export type UnavailableEntry = { id: number; start: Date; end: Date; title: string };

/** The design is set in October 2026, so "today" is fixed to keep the calendar matching it. */
export const MOCK_TODAY = new Date(2026, 9, 12);

export const initialEntries: UnavailableEntry[] = [
  { id: 1, start: new Date(2026, 9, 15), end: new Date(2026, 9, 18), title: "Travelling" },
];

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));
export const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const dayLabel = (d: Date) =>
  `${WEEKDAYS_SHORT[d.getDay()]}, ${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}`;

export function entryRange(e: UnavailableEntry) {
  const a = e.start.getDate();
  const b = e.end.getDate();
  return a === b && e.start.getMonth() === e.end.getMonth() ? `${a}` : `${a}–${b}`;
}

/** Already-booked calls, used to warn when new unavailable days overlap them. */
export const bookedCalls = [
  { name: "Ananya Rao", date: new Date(2026, 9, 21), time: "6:00 PM", kind: "Voice" },
  { name: "Mamaearth", date: new Date(2026, 9, 22), time: "2:00 PM", kind: "Video" },
];
