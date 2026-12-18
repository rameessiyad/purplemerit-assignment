import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Radio,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { stats, type CallState } from "@/lib/mockBookings";
import { NextCallCard } from "./NextCallCard";
import { RequestsProvider } from "./RequestsState";
import { RequestsSection } from "./RequestsSection";
import { SummaryTiles } from "./SummaryTiles";
import { UpcomingSection } from "./UpcomingSection";

function StatCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  const [change, ...rest] = delta.split(" ");
  return (
    <div className="rounded-[12px] border border-[#ececee] bg-white p-[10px] pb-[18px]">
      <div className="rounded-[4px] bg-[#f4f4f4] px-[8px] pb-[10px] pt-[8px]">
        <div className="flex items-center gap-[7px]">
          <Radio size={14} strokeWidth={1.8} className="shrink-0 text-[#7c4dff]" />
          <span className="text-[14px] leading-[20px] text-[#666]">{label}</span>
        </div>
        <p className="mt-[3px] pl-[21px] text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-[#18181b]">
          {value}
        </p>
      </div>
      <p className="mt-4 flex items-center gap-1.5 px-1 text-[16px] leading-[20px]">
        <TrendingUp size={16} strokeWidth={1.8} className="text-[#2f9e5f]" />
        <span className="font-medium text-[#2f9e5f]">{change}</span>
        <span className="text-[#666]">{rest.join(" ")}</span>
      </p>
    </div>
  );
}

function AiAgentCard() {
  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-[#e4e4e7] bg-white px-5 py-[13px]">
      <Sparkles size={16} strokeWidth={1.5} className="shrink-0 text-[#2b2b33]" />
      <p className="min-w-0 flex-1 text-[14px] leading-[18px] text-[#2b2b33]">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>
      <button
        type="button"
        className="flex shrink-0 cursor-pointer items-center gap-1 text-[14px] font-medium text-[#18181b]"
      >
        View all
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

export function BookingsDashboard({ state }: { state: CallState }) {
  return (
    <div className="px-5 pb-16 pt-[30px] sm:pl-[34px] sm:pr-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">Bookings</h1>
          <p className="mt-[3px] text-[15px] text-[#666]">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <Link
          href="/bookings/availability"
          className="flex h-[41px] items-center gap-2 rounded-[10px] border border-[#e4e4e7] bg-white px-[24px] text-[15px] font-semibold text-[#18181b] hover:bg-[#fafafa]"
        >
          <CalendarDays size={14} strokeWidth={1.6} />
          Manage availability &amp; Pricing
        </Link>
      </div>

      <div className="mt-[34px] grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <hr className="mt-6 border-[#ececee]" />

      <RequestsProvider>
      <div className="mt-[32px] grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="order-2 min-w-0 lg:order-none">
          <div className="flex justify-end">
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1 text-[14px] font-medium text-[#18181b]"
            >
              Past calls
              <ChevronRight size={14} />
            </button>
          </div>
          <RequestsSection overlapNotice={state === "later"} />
          <UpcomingSection state={state} />
        </div>
        <div className="order-1 flex flex-col gap-4 lg:order-none">
          <SummaryTiles />
          <NextCallCard state={state} />
          <AiAgentCard />
        </div>
      </div>
      </RequestsProvider>
    </div>
  );
}
