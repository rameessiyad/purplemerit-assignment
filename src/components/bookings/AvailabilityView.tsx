"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Toast } from "@/components/ui/Toast";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Globe,
  X,
} from "lucide-react";
import { useNavigationGuard, useUnsavedChangesGuard } from "@/components/dashboard/NavigationGuard";
import {
  MONTHS_SHORT,
  entryRange,
  initialDays,
  initialEntries,
  startOfDay,
  type Range,
  type UnavailableEntry,
} from "@/lib/availability";
import { markBookingsSetUp } from "@/lib/bookingSetup";
import { AddUnavailableDialog } from "./AddUnavailableDialog";
import { UnsavedChangesDialog } from "./UnsavedChangesDialog";
import { WeeklyHours } from "./WeeklyHours";

const card = "rounded-[16px] border border-[#e4e4e7] bg-white";

function UnavailableDays({
  entries,
  onAdd,
  onRemove,
}: {
  entries: UnavailableEntry[];
  onAdd: () => void;
  onRemove: (id: number) => void;
}) {
  return (
    <section className={`${card} p-[21px]`}>
      <h2 className="text-[16px] font-semibold leading-[20px]">Unavailable days</h2>
      <p className="mt-3 text-[13px] leading-[17px] text-[#666]">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      {entries.map((e) => (
        <div key={e.id} className="mt-4 flex h-[54px] items-center gap-3 rounded-[10px] bg-[#f4f4f6] px-[14px]">
          <div className="text-center">
            <p className="text-[10px] uppercase leading-[12px] text-[#71717a]">
              {MONTHS_SHORT[e.start.getMonth()]}
            </p>
            <p className="text-[17px] font-semibold leading-[20px]">{entryRange(e)}</p>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold leading-[17px]">{e.title}</p>
            <p className="text-[13px] leading-[17px] text-[#666]">Unavailable all day</p>
          </div>
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onRemove(e.id)}
            className="cursor-pointer text-[#71717a]"
          >
            <X size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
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
    <Toast>
      <Check size={16} strokeWidth={2} />
      Availability saved · Your booked calls stay as they are
    </Toast>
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
  const [entries, setEntries] = useState<UnavailableEntry[]>(initialEntries);
  const [addingDays, setAddingDays] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState<"availability" | "pricing">("availability");
  // What the unsaved-changes dialog is guarding: leaving the page, or switching to Pricing.
  const [pending, setPending] = useState<{ kind: "leave"; href: string } | { kind: "tab" } | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState({ days: initialDays, entries: initialEntries });
  const router = useRouter();
  const nav = useNavigationGuard();
  useUnsavedChangesGuard(dirty, (href) => setPending({ kind: "leave", href }));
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

  const commit = () => {
    markBookingsSetUp();
    setSavedSnapshot({ days, entries });
    setDirty(false);
  };
  const save = () => {
    commit();
    setStatus("saving");
  };
  const discard = () => {
    setDays(savedSnapshot.days);
    setEntries(savedSnapshot.entries);
    setDirty(false);
  };
  const openPricing = () => (dirty ? setPending({ kind: "tab" }) : setTab("pricing"));

  const edit = (fn: (d: typeof days) => typeof days) => {
    setDays(fn);
    setDirty(true);
  };
  const toggle = (i: number) =>
    edit((d) => d.map((x, idx) => (idx === i ? { ...x, enabled: !x.enabled } : x)));
  const addRange = (i: number, r: Range) =>
    edit((d) =>
      d.map((x, idx) =>
        idx === i ? { ...x, ranges: [...x.ranges, r].sort((a, b) => a.s - b.s) } : x,
      ),
    );
  // Copying replaces the target days' hours and switches them on.
  const copyHours = (from: number, targets: number[]) =>
    edit((d) =>
      d.map((x, idx) =>
        targets.includes(idx)
          ? { ...x, enabled: true, ranges: d[from].ranges.map((r) => ({ ...r })) }
          : x,
      ),
    );
  const addEntry = (start: Date, end: Date, note: string) => {
    setEntries((l) =>
      [...l, { id: Date.now(), start: startOfDay(start), end: startOfDay(end), title: note || "Unavailable" }].sort(
        (a, b) => a.start.getTime() - b.start.getTime(),
      ),
    );
    setAddingDays(false);
    setDirty(true);
  };

  return (
    <div className="px-5 pb-28 pt-8 sm:pl-[34px] sm:pr-10">
      <Link
        href="/bookings"
        onClick={(e) => nav.intercept(e, "/bookings")}
        className="inline-flex items-center gap-2 text-[14px] text-[#2b2b33]">
        <ArrowLeft size={14} />
        Bookings
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">Availability &amp; pricing</h1>
          <p className="mt-2 text-[15px] text-[#666]">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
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

      <div
        role="tablist"
        className="mt-[26px] inline-flex rounded-[12px] border border-[#e4e4e7] bg-white p-1"
      >
        {(
          [
            ["availability", "Availability", CalendarDays],
            ["pricing", "Pricing", CircleDollarSign],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => (id === "pricing" ? openPricing() : setTab(id))}
            className={`flex h-[36px] cursor-pointer items-center gap-2 rounded-[8px] px-4 text-[15px] font-medium ${
              tab === id ? "bg-[#18181b] text-white" : "text-[#52525b] hover:text-[#18181b]"
            }`}
          >
            <Icon size={14} strokeWidth={1.6} />
            {label}
          </button>
        ))}
      </div>

      {tab === "pricing" ? (
        <p className="mt-[25px] rounded-[16px] border border-dashed border-[#d4d4d8] p-10 text-center text-[14px] text-[#71717a]">
          The Pricing tab has no design yet.
        </p>
      ) : (
      <div className="mt-[25px] grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_359px]">
        <WeeklyHours days={days} onToggle={toggle} onAddRange={addRange} onCopy={copyHours} />
        <div className="flex flex-col gap-4">
          <UnavailableDays
            entries={entries}
            onAdd={() => setAddingDays(true)}
            onRemove={(id) => {
              setEntries((l) => l.filter((e) => e.id !== id));
              setDirty(true);
            }}
          />
          <BookingRules />
          <BarterCard />
        </div>
      </div>
      )}

      {pending?.kind === "leave" && (
        <UnsavedChangesDialog
          body="You changed your weekly hours. If you leave now, these changes won’t be saved."
          saveLabel="Save and leave"
          stayLabel="Keep editing"
          onStay={() => setPending(null)}
          onDiscard={() => router.push(pending.href)}
          onSave={() => {
            commit();
            router.push(pending.href);
          }}
        />
      )}
      {pending?.kind === "tab" && (
        <UnsavedChangesDialog
          body="You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost."
          saveLabel="Save availability"
          stayLabel="Stay on Availability"
          onStay={() => setPending(null)}
          onDiscard={() => {
            discard();
            setPending(null);
            setTab("pricing");
          }}
          onSave={() => {
            save();
            setPending(null);
            setTab("pricing");
          }}
        />
      )}

      {addingDays && (
        <AddUnavailableDialog
          entries={entries}
          onCancel={() => setAddingDays(false)}
          onAdd={addEntry}
        />
      )}
      {status === "saved" ? <SavedToast /> : <BookingLinkBar />}
    </div>
  );
}
