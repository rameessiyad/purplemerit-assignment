"use client";

import { useEffect, useRef, useState } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { fmtRange, sameRanges, type Day } from "@/lib/availability";

function joinNames(names: string[]) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function CopyHoursPopover({
  days,
  from,
  onClose,
  onApply,
}: {
  days: Day[];
  from: number;
  onClose: () => void;
  onApply: (targets: number[]) => void;
}) {
  const src = days[from];
  const others = days.map((d, i) => ({ d, i })).filter((x) => x.i !== from);
  const same = (i: number) => days[i].enabled && sameRanges(days[i].ranges, src.ranges);

  // Weekdays whose hours differ start ticked.
  const [picked, setPicked] = useState<number[]>(() =>
    others.filter((x) => x.i < 5 && !same(x.i)).map((x) => x.i),
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const sameNames = others.filter((x) => same(x.i)).map((x) => x.d.name.slice(0, 3));
  const toggle = (i: number) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const label =
    picked.length === 1 ? `Copy to ${days[picked[0]].name}` : `Copy to ${picked.length} days`;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Copy ${src.name}’s hours`}
      className="absolute right-0 top-[calc(50%+56px)] z-30 w-[279px] rounded-[14px] border border-[#e4e4e7] bg-white p-[18px] shadow-[0_12px_32px_rgba(0,0,0,0.14)]"
    >
      <p className="text-[16px] font-semibold leading-[20px]">Copy {src.name}’s hours to</p>
      <p className="mt-[6px] text-[13px] leading-[17px] text-[#666]">
        {src.ranges.map(fmtRange).join(", ")}
      </p>
      {sameNames.length > 0 && (
        <p className="mt-3 rounded-[8px] bg-[#f4f4f6] px-3 py-2 text-[13px] leading-[17px] text-[#2b2b33]">
          {joinNames(sameNames)} already have these hours — nothing to copy there.
        </p>
      )}
      <ul className="mt-2">
        {others.map(({ d, i }) => {
          const isSame = same(i);
          return (
            <li key={d.name}>
              <label
                className={`flex h-9 items-center gap-3 text-[14px] ${
                  isSame ? "cursor-default text-[#a1a1aa]" : "cursor-pointer text-[#2b2b33]"
                }`}
              >
                <Checkbox
                  size={18}
                  label={d.name}
                  checked={isSame || picked.includes(i)}
                  disabled={isSame}
                  onChange={() => toggle(i)}
                />
                <span className="flex-1">{d.name}</span>
                {isSame ? (
                  <span className="text-[12px]">Same hours</span>
                ) : !d.enabled ? (
                  <span className="text-[12px] text-[#71717a]">Turns it on</span>
                ) : null}
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[12px] text-[#888]">Replaces the hours on the days you pick.</p>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="h-[34px] cursor-pointer rounded-[8px] border border-[#e4e4e7] bg-white px-[18px] text-[14px] font-semibold hover:bg-[#fafafa]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={picked.length === 0}
          onClick={() => onApply(picked)}
          className="h-[34px] cursor-pointer rounded-[8px] bg-[#18181b] px-[17px] text-[14px] font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:bg-[#d4d4d8]"
        >
          {label}
        </button>
      </div>
    </div>
  );
}
