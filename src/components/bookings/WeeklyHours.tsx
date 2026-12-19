"use client";

import { useState } from "react";
import { Plus, Shield } from "lucide-react";
import { Checkbox } from "@/components/ui/Checkbox";
import { fmtRange, nextFreeRange, type Day, type Range } from "@/lib/availability";
import { CopyHoursPopover } from "./CopyHoursPopover";
import { TimeRangeEditor } from "./TimeRangeEditor";

const chip =
  "inline-flex h-[33px] items-center whitespace-nowrap rounded-[8px] border border-[#d4d4d8] bg-white px-[15px] text-[14px] text-[#18181b]";

export function WeeklyHours({
  days,
  onToggle,
  onAddRange,
  onCopy,
}: {
  days: Day[];
  onToggle: (i: number) => void;
  onAddRange: (i: number, r: Range) => void;
  onCopy: (from: number, targets: number[]) => void;
}) {
  const [editing, setEditing] = useState<number | null>(null);
  const [copyFrom, setCopyFrom] = useState<number | null>(null);

  return (
    <section className="rounded-[16px] border border-[#e4e4e7] bg-white p-[25px]">
      <h2 className="text-[18px] font-semibold leading-[22px] tracking-[-0.01em]">Weekly hours</h2>
      <p className="mt-3 max-w-[820px] text-[14px] leading-[18px] text-[#666]">
        Set when you’re free. Fans and brands book from these hours — you approve every request.
        Brand calls follow your AI agent’s hours while it’s on.
      </p>

      <ul className="mt-[22px]">
        {days.map((day, i) => {
          const isEditing = editing === i;
          const copyOpen = copyFrom === i;
          return (
            <li
              key={day.name}
              className="relative flex flex-wrap items-center gap-y-2 border-b border-[#e8e8ea] py-[12px] last:border-b-0"
            >
              <div className="flex w-[152px] shrink-0 items-center gap-4">
                <Checkbox checked={day.enabled} onChange={() => onToggle(i)} label={day.name} />
                <span
                  className={`text-[15px] ${day.enabled ? "font-semibold text-[#18181b]" : "text-[#8e8e96]"}`}
                >
                  {day.name}
                </span>
              </div>

              <div className="flex min-w-[200px] flex-1 flex-col items-start gap-2 sm:min-w-0">
                {day.enabled ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      {day.ranges.map((r) => (
                        <button key={r.s} type="button" className={`${chip} cursor-pointer`}>
                          {fmtRange(r)}
                        </button>
                      ))}
                      {!isEditing && (
                        <button
                          type="button"
                          aria-label={`Add hours for ${day.name}`}
                          onClick={() => {
                            setCopyFrom(null);
                            setEditing(i);
                          }}
                          className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-[#d4d4d8] bg-white"
                        >
                          <Plus size={14} />
                        </button>
                      )}
                    </div>
                    {isEditing && (
                      <TimeRangeEditor
                        initial={nextFreeRange(day.ranges)}
                        taken={day.ranges}
                        onCancel={() => setEditing(null)}
                        onConfirm={(r) => {
                          onAddRange(i, r);
                          setEditing(null);
                        }}
                      />
                    )}
                  </>
                ) : (
                  <span className="text-[14px] text-[#8e8e96]">Unavailable</span>
                )}
              </div>

              <button
                type="button"
                disabled={day.ranges.length === 0}
                onClick={() => {
                  setEditing(null);
                  setCopyFrom(i);
                }}
                className={`text-[14px] ${
                  copyOpen ? "font-semibold text-[#18181b]" : "text-[#8e8e96]"
                } enabled:cursor-pointer`}
              >
                Copy
              </button>

              {copyOpen && (
                <CopyHoursPopover
                  days={days}
                  from={i}
                  onClose={() => setCopyFrom(null)}
                  onApply={(targets) => {
                    onCopy(i, targets);
                    setCopyFrom(null);
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-[22px] flex items-start gap-3 rounded-[10px] bg-[#f4f4f6] px-4 py-3">
        <Shield size={14} strokeWidth={1.6} className="mt-[2px] shrink-0 text-[#52525b]" />
        <p className="text-[13px] leading-[18px] text-[#3f3f46]">
          Changes to your hours only apply to new bookings — calls already booked won’t change.
          Every request needs your approval, and unanswered requests expire after 48h or 2h before
          the call.
        </p>
      </div>
    </section>
  );
}
