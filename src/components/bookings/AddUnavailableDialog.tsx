"use client";

import { useId, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, TriangleAlert, X } from "lucide-react";
import {
  MONTHS,
  MONTHS_SHORT,
  MOCK_TODAY,
  bookedCalls,
  dayLabel,
  entryRange,
  startOfDay,
  type UnavailableEntry,
} from "@/lib/availability";
import { useDialogBehavior } from "./useDialogBehavior";

const DAY = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const t = (d: Date) => startOfDay(d).getTime();

export function AddUnavailableDialog({
  entries,
  onCancel,
  onAdd,
}: {
  entries: UnavailableEntry[];
  onCancel: () => void;
  onAdd: (start: Date, end: Date, note: string) => void;
}) {
  useDialogBehavior(onCancel);
  const titleId = useId();
  const [view, setView] = useState({ y: MOCK_TODAY.getFullYear(), m: MOCK_TODAY.getMonth() });
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [note, setNote] = useState("");

  const blockedBy = (d: Date) =>
    entries.find((e) => t(d) >= t(e.start) && t(d) <= t(e.end)) ?? null;
  const isBlocked = (d: Date) => t(d) < t(MOCK_TODAY) || !!blockedBy(d);
  const crossesBlocked = (a: Date, b: Date) => {
    for (let x = t(a); x <= t(b); x += DAY) if (isBlocked(new Date(x))) return true;
    return false;
  };

  const pick = (d: Date) => {
    if (isBlocked(d)) return;
    if (!start || end) {
      setStart(d);
      setEnd(null);
    } else if (t(d) < t(start) || crossesBlocked(start, d)) {
      setStart(d);
    } else {
      setEnd(d);
    }
  };

  // Monday-first month grid.
  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(view.y, view.m + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.y, view.m, i + 1))] as (Date | null)[];
  }, [view]);

  const to = end ?? start;
  const inRange = (d: Date) => !!start && !!to && t(d) >= t(start) && t(d) <= t(to);
  const days = start && to ? (t(to) - t(start)) / DAY + 1 : 0;
  const clashes = start && to ? bookedCalls.filter((c) => t(c.date) >= t(start) && t(c.date) <= t(to)) : [];
  const monthNotes = entries.filter(
    (e) => e.start.getFullYear() === view.y && e.start.getMonth() === view.m,
  );
  const shift = (n: number) =>
    setView(({ y, m }) => {
      const d = new Date(y, m + n, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/45" onClick={onCancel} aria-hidden />
      <div className="relative flex min-h-full items-start justify-center p-4 pt-[60px]">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="relative w-full max-w-[560px] rounded-[20px] bg-white p-7"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onCancel}
            className="absolute right-7 top-8 cursor-pointer text-[#2b2b33]"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
          <h2 id={titleId} className="text-[22px] font-semibold leading-[28px] tracking-[-0.01em]">
            Add unavailable days
          </h2>
          <p className="mt-[2px] text-[14px] text-[#666]">
            Pick the days you’re not available. No one can book you on these days.
          </p>

          <div className="mt-[18px] rounded-[12px] border border-[#e4e4e7] p-4">
            <div className="flex items-center justify-between">
              <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className="cursor-pointer p-1 text-[#52525b]">
                <ChevronLeft size={16} />
              </button>
              <p className="text-[15px] font-semibold">
                {MONTHS[view.m]} {view.y}
              </p>
              <button type="button" aria-label="Next month" onClick={() => shift(1)} className="cursor-pointer p-1 text-[#52525b]">
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-7 text-center text-[12px] text-[#71717a]">
              {WEEKDAYS.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
            <div className="mt-[10px] grid grid-cols-7 gap-y-[7px]">
              {cells.map((d, i) => {
                if (!d) return <span key={i} />;
                const blocked = isBlocked(d);
                const selected = inRange(d);
                const edge = !!start && (t(d) === t(start) || (!!to && t(d) === t(to)));
                const isStart = !!start && t(d) === t(start);
                const isEnd = !!to && t(d) === t(to);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={blocked}
                    onClick={() => pick(d)}
                    className={`h-[35px] text-[15px] ${
                      selected
                        ? edge
                          ? `bg-[#18181b] font-medium text-white ${isStart ? "rounded-l-[8px]" : ""} ${isEnd ? "rounded-r-[8px]" : ""}`
                          : "bg-[#e6e4ea] font-medium text-[#18181b]"
                        : blocked
                          ? "cursor-default text-[#b8b8c0]"
                          : "cursor-pointer font-medium text-[#18181b] hover:rounded-[8px] hover:bg-[#f4f4f6]"
                    }`}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>
            {monthNotes.map((e) => (
              <p key={e.id} className="mt-3 text-[12px] text-[#888]">
                {MONTHS_SHORT[e.start.getMonth()]} {entryRange(e)} is already unavailable ({e.title})
              </p>
            ))}
          </div>

          {start && to && (
            <p className="mt-[18px] flex items-center gap-2.5 rounded-[8px] bg-[#f0efec] px-[14px] py-[9px] text-[15px] font-medium">
              <CalendarDays size={14} strokeWidth={1.5} />
              {dayLabel(start)}
              {days > 1 && ` – ${dayLabel(to)}`} · {days} {days === 1 ? "day" : "days"} unavailable
            </p>
          )}

          <label className="mt-5 block text-[14px] font-medium" htmlFor={`${titleId}-note`}>
            Note for yourself (optional)
          </label>
          <input
            id={`${titleId}-note`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Travelling"
            className="mt-2 h-10 w-full rounded-[10px] border border-[#d4d4d8] px-[15px] text-[15px] outline-none placeholder:text-[#a1a1aa] focus:border-2 focus:border-[#18181b] focus:px-[14px]"
          />

          {clashes.length > 0 && (
            <div className="mt-5 rounded-[12px] bg-[#fff3e0] px-[17px] py-[14px] text-[#b45f06]">
              <p className="flex items-center gap-2 text-[15px] font-semibold">
                <TriangleAlert size={15} strokeWidth={1.8} />
                {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days
              </p>
              <ul className="mt-2 space-y-1">
                {clashes.map((c) => (
                  <li key={c.name} className="text-[14px] text-[#666]">
                    <span className="mr-2 text-[15px] font-semibold text-[#18181b]">{c.name}</span>
                    {dayLabel(c.date)} · {c.time} · {c.kind}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[14px] leading-[24px]">
                These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll
                get your booking link to pick another time.
              </p>
            </div>
          )}

          <div className="mt-5 flex justify-end gap-[10px]">
            <button
              type="button"
              onClick={onCancel}
              className="h-[41px] cursor-pointer rounded-[10px] border border-[#e4e4e7] bg-white px-[23px] text-[15px] font-semibold hover:bg-[#fafafa]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!start}
              onClick={() => start && onAdd(start, to ?? start, note.trim())}
              className="h-[41px] cursor-pointer rounded-[10px] bg-[#18181b] px-[23px] text-[15px] font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:bg-[#d4d4d8]"
            >
              Add unavailable days
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
