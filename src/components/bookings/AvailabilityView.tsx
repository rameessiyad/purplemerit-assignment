"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Plus,
  Shield,
  X,
} from "lucide-react";

type Day = { name: string; enabled: boolean; ranges: string[] };

const initialDays: Day[] = [
  { name: "Monday", enabled: true, ranges: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"] },
  { name: "Tuesday", enabled: true, ranges: ["10:00 AM – 1:00 PM", "2:00 – 6:00 PM"] },
  { name: "Wednesday", enabled: true, ranges: ["10:00 AM – 6:00 PM"] },
  { name: "Thursday", enabled: true, ranges: ["11:00 AM – 1:00 PM", "2:00 – 6:00 PM"] },
  { name: "Friday", enabled: true, ranges: ["10:00 AM – 4:00 PM"] },
  { name: "Saturday", enabled: true, ranges: ["11:00 AM – 2:00 PM"] },
  { name: "Sunday", enabled: false, ranges: [] },
];

const card = "rounded-[16px] border border-[#e4e4e7] bg-white";
const chip =
  "inline-flex h-[33px] items-center rounded-[8px] border border-[#d4d4d8] bg-white px-[15px] text-[14px] text-[#18181b]";

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border ${
        checked ? "border-[#18181b] bg-[#18181b] text-white" : "border-[#d4d4d8] bg-white"
      }`}
    >
      {checked && <Check size={14} strokeWidth={2.5} />}
    </button>
  );
}

function WeeklyHours({ days, onToggle }: { days: Day[]; onToggle: (i: number) => void }) {
  return (
    <section className={`${card} p-[25px]`}>
      <h2 className="text-[18px] font-semibold leading-[22px] tracking-[-0.01em]">Weekly hours</h2>
      <p className="mt-3 max-w-[820px] text-[14px] leading-[18px] text-[#666]">
        Set when you’re free. Fans and brands book from these hours — you approve every request.
        Brand calls follow your AI agent’s hours while it’s on.
      </p>

      <ul className="mt-[22px]">
        {days.map((day, i) => (
          <li
            key={day.name}
            className={`flex flex-wrap items-center gap-y-2 border-b border-[#e8e8ea] py-[12px] ${
              i === 0 ? "border-t-0" : ""
            }`}
          >
            <div className="flex w-[152px] shrink-0 items-center gap-4">
              <Checkbox checked={day.enabled} onChange={() => onToggle(i)} label={day.name} />
              <span
                className={`text-[15px] ${day.enabled ? "font-semibold text-[#18181b]" : "text-[#8e8e96]"}`}
              >
                {day.name}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {day.enabled ? (
                <>
                  {day.ranges.map((r) => (
                    <button key={r} type="button" className={`${chip} cursor-pointer whitespace-nowrap`}>
                      {r}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label={`Add hours for ${day.name}`}
                    className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-[#d4d4d8] bg-white"
                  >
                    <Plus size={14} />
                  </button>
                </>
              ) : (
                <span className="text-[14px] text-[#8e8e96]">Unavailable</span>
              )}
            </div>
            <button type="button" className="cursor-pointer text-[14px] text-[#8e8e96]">
              Copy
            </button>
          </li>
        ))}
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

function UnavailableDays() {
  const [entries, setEntries] = useState([{ id: 1, month: "Oct", range: "15–18", title: "Travelling" }]);
  return (
    <section className={`${card} p-[21px]`}>
      <h2 className="text-[16px] font-semibold leading-[20px]">Unavailable days</h2>
      <p className="mt-3 text-[13px] leading-[17px] text-[#666]">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      {entries.map((e) => (
        <div key={e.id} className="mt-4 flex h-[54px] items-center gap-3 rounded-[10px] bg-[#f4f4f6] px-[14px]">
          <div className="text-center">
            <p className="text-[10px] uppercase leading-[12px] text-[#71717a]">{e.month}</p>
            <p className="text-[17px] font-semibold leading-[20px]">{e.range}</p>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold leading-[17px]">{e.title}</p>
            <p className="text-[13px] leading-[17px] text-[#666]">Unavailable all day</p>
          </div>
          <button
            type="button"
            aria-label="Remove"
            onClick={() => setEntries((l) => l.filter((x) => x.id !== e.id))}
            className="cursor-pointer text-[#71717a]"
          >
            <X size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="mt-3 flex h-[34px] w-full cursor-pointer items-center justify-center rounded-[8px] border border-[#e4e4e7] text-[14px] font-medium"
      >
        Add unavailable days
      </button>
    </section>
  );
}

function Rule({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-[45px] items-center justify-between">
      <span className="text-[14px] font-medium">{label}</span>
      <button
        type="button"
        className="inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#f4f4f6] px-3 text-[14px]"
      >
        {value}
        <ChevronDown size={12} className="text-[#71717a]" />
      </button>
    </div>
  );
}

function BookingRules() {
  return (
    <section className={`${card} p-[21px]`}>
      <h2 className="text-[16px] font-semibold leading-[20px]">Booking rules</h2>
      <p className="mt-3 text-[13px] leading-[17px] text-[#666]">
        Recommended settings — most creators keep these.
      </p>
      <div className="mt-3">
        <Rule label="Break between calls" value="15 min" />
        <Rule label="Notice before a booking" value="24 hours" />
        <Rule label="Book up to" value="30 days ahead" />
      </div>
      <button type="button" className="mt-2 cursor-pointer text-[13px] font-semibold">
        Reset to recommended
      </button>
    </section>
  );
}

function BarterCard() {
  return (
    <section className={`${card} p-[21px]`}>
      <h2 className="text-[16px] font-semibold leading-[20px]">Barter collaborations</h2>
      <p className="mt-3 text-[13px] leading-[16px] text-[#666]">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your
        Instagram follower count.
      </p>
      <p className="mt-3 flex items-start gap-2 text-[14px] font-semibold leading-[18px]">
        <span className="mt-[6px] h-2 w-2 shrink-0 rounded-full bg-[#18181b]" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-3 text-[13px] leading-[16px] text-[#666]">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  );
}

function SavedToast() {
  return (
    <div
      role="status"
      className="fixed bottom-[30px] left-1/2 z-20 flex h-[41px] max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-[10px] bg-[#2d9b62] pl-[18px] pr-4 text-[14px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
    >
      <Check size={16} strokeWidth={2} />
      Availability saved · Your booked calls stay as they are
    </div>
  );
}

function BookingLinkBar() {
  return (
    <div className="fixed bottom-6 right-4 z-10 flex h-[52px] items-center gap-3 rounded-full border border-[#e4e4e7] bg-white py-2 pl-4 pr-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:right-8">
      <Globe size={16} strokeWidth={1.6} className="text-[#52525b]" />
      <div className="leading-none">
        <p className="text-[11px] text-[#666]">Your booking page</p>
        <p className="mt-1 text-[14px] font-semibold">creator.link/aisha</p>
      </div>
      <button
        type="button"
        className="h-[33px] cursor-pointer rounded-full border border-[#e4e4e7] bg-white px-4 text-[14px] font-medium"
      >
        Copy
      </button>
      <button
        type="button"
        className="flex h-[33px] cursor-pointer items-center gap-1.5 rounded-full bg-[#18181b] px-4 text-[14px] font-medium text-white"
      >
        <ArrowUpRight size={14} />
        Open
      </button>
    </div>
  );
}

export function AvailabilityView() {
  const [days, setDays] = useState(initialDays);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  // No backend: "saving" is simulated, and the toast clears itself after a few seconds.
  useEffect(() => {
    if (status === "idle") return;
    const t = setTimeout(
      () => setStatus(status === "saving" ? "saved" : "idle"),
      status === "saving" ? 900 : 3500,
    );
    return () => clearTimeout(t);
  }, [status]);

  const save = () => {
    setDirty(false);
    setStatus("saving");
  };

  const toggle = (i: number) => {
    setDays((d) => d.map((x, idx) => (idx === i ? { ...x, enabled: !x.enabled } : x)));
    setDirty(true);
  };

  return (
    <div className="px-5 pb-28 pt-8 sm:pl-[34px] sm:pr-10">
      <Link href="/bookings" className="inline-flex items-center gap-2 text-[14px] text-[#2b2b33]">
        <ArrowLeft size={14} />
        Bookings
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">Availability</h1>
          <p className="mt-2 text-[15px] text-[#666]">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-[38px] cursor-pointer items-center gap-2 rounded-[10px] border border-[#e4e4e7] bg-white px-4 text-[14px]"
          >
            <Globe size={14} strokeWidth={1.6} className="text-[#52525b]" />
            Asia/Kolkata (IST)
            <ChevronDown size={14} className="text-[#71717a]" />
          </button>
          <button
            type="button"
            disabled={!dirty}
            onClick={save}
            className={`h-[38px] rounded-[10px] px-[22px] text-[15px] font-medium enabled:cursor-pointer ${
              status === "saving"
                ? "bg-[#2d2d3a] text-white"
                : "bg-[#ececee] text-[#a1a1aa] enabled:bg-[#18181b] enabled:text-white"
            }`}
          >
            {status === "saving" ? "Saving…" : "Save availability"}
          </button>
        </div>
      </div>

      <div className="mt-[22px] grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_359px]">
        <WeeklyHours days={days} onToggle={toggle} />
        <div className="flex flex-col gap-4">
          <UnavailableDays />
          <BookingRules />
          <BarterCard />
        </div>
      </div>

      {status === "saved" ? <SavedToast /> : <BookingLinkBar />}
    </div>
  );
}
