"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { TIME_OPTIONS, fmtTime, isInUse, type Range } from "@/lib/availability";

function TimeSelect({
  value,
  open,
  options,
  taken,
  onToggle,
  onPick,
}: {
  value: number;
  open: boolean;
  options: number[];
  taken: Range[];
  onToggle: () => void;
  onPick: (t: number) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);

  // Bring the selected time into view without scrolling the page.
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const sel = list?.querySelector<HTMLElement>("[data-selected]");
    if (list && sel) list.scrollTop = sel.offsetTop - 80;
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-[33px] cursor-pointer items-center gap-2 rounded-[8px] bg-white px-[13px] text-[14px] ${
          open ? "border-2 border-[#18181b] px-[12px]" : "border border-[#d4d4d8]"
        }`}
      >
        {fmtTime(value)}
        <ChevronDown size={13} className="text-[#52525b]" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-[189px] rounded-[12px] border border-[#e4e4e7] bg-white p-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.14)]">
          <div ref={listRef} role="listbox" className="relative max-h-[205px] overflow-y-auto">
            {options.map((t) => {
              const used = isInUse(taken, t);
              const selected = t === value;
              return (
                <button
                  key={t}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  disabled={used}
                  data-selected={selected ? "" : undefined}
                  onClick={() => onPick(t)}
                  className={`flex h-[33px] w-full items-center justify-between rounded-[8px] px-3 text-[14px] ${
                    used
                      ? "cursor-default text-[#b0b0b8]"
                      : selected
                        ? "cursor-pointer bg-[#f0efec] font-medium text-[#18181b]"
                        : "cursor-pointer text-[#2b2b33] hover:bg-[#f7f7f5]"
                  }`}
                >
                  {fmtTime(t)}
                  {used && <span className="text-[11px]">In use</span>}
                  {selected && <Check size={14} strokeWidth={1.8} />}
                </button>
              );
            })}
          </div>
          <p className="mt-1 border-t border-[#e4e4e7] px-2 pb-1 pt-2 text-[12px] leading-[17px] text-[#888]">
            Times already in your hours are greyed out.
          </p>
        </div>
      )}
    </div>
  );
}

/** Inline editor for one new time range: start – end, confirm, cancel. */
export function TimeRangeEditor({
  initial,
  taken,
  onConfirm,
  onCancel,
}: {
  initial: Range;
  taken: Range[];
  onConfirm: (r: Range) => void;
  onCancel: () => void;
}) {
  const [range, setRange] = useState(initial);
  const [menu, setMenu] = useState<"s" | "e" | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menu]);

  // End must come after start and must not run over another range.
  const nextStart = taken.find((r) => r.s > range.s)?.s ?? Infinity;
  const endOptions = TIME_OPTIONS.concat(24 * 60).filter((t) => t > range.s && t <= nextStart);
  const startOptions = TIME_OPTIONS.filter((t) => t < 24 * 60 - 30);

  const pickStart = (t: number) => {
    const next = taken.find((r) => r.s > t)?.s ?? Infinity;
    const e = range.e > t && range.e <= next ? range.e : Math.min(t + 60, next, 24 * 60);
    setRange({ s: t, e });
    setMenu(null);
  };

  return (
    <div ref={wrapRef} className="inline-flex w-fit items-center gap-2 rounded-[10px] bg-[#f0efec] p-[5px]">
      <TimeSelect
        value={range.s}
        open={menu === "s"}
        options={startOptions}
        taken={taken}
        onToggle={() => setMenu(menu === "s" ? null : "s")}
        onPick={pickStart}
      />
      <span className="text-[#71717a]">–</span>
      <TimeSelect
        value={range.e}
        open={menu === "e"}
        options={endOptions}
        taken={taken}
        onToggle={() => setMenu(menu === "e" ? null : "e")}
        onPick={(t) => {
          setRange({ ...range, e: t });
          setMenu(null);
        }}
      />
      <button
        type="button"
        aria-label="Add hours"
        onClick={() => onConfirm(range)}
        className="flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded-[8px] bg-[#18181b] text-white"
      >
        <Check size={14} strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-[#f7f7f5] text-[#52525b]"
      >
        <X size={13} />
      </button>
    </div>
  );
}
