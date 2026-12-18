"use client";

import { Bell, CalendarDays, Wallet } from "lucide-react";
import { useRequests } from "./RequestsState";

function Tile({ icon, title, value, note }: { icon: React.ReactNode; title: string; value: string; note: string }) {
  return (
    <div className="rounded-[14px] border border-[#e4e4e7] bg-white p-[17px]">
      <div className="flex items-start gap-2.5 text-[14px] leading-[17px] text-[#2b2b33]">
        <span className="mt-[1px] shrink-0 text-[#52525b]">{icon}</span>
        {title}
      </div>
      <p className="mt-[14px] text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">{value}</p>
      <p className="mt-[6px] text-[13px] leading-[20px] text-[#888]">{note}</p>
    </div>
  );
}

/** Summary tiles shown once a request has been handled (design: "Calls after declining"). */
export function SummaryTiles() {
  const { declined } = useRequests();
  if (declined.length === 0) return null;
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <Tile
          icon={<Bell size={14} strokeWidth={1.5} />}
          title="Needs your response"
          value="03"
          note="2 from fans · 2 from brands"
        />
        <Tile
          icon={<CalendarDays size={14} strokeWidth={1.5} />}
          title="Upcoming this week"
          value="05"
          note="Next: Today, 4:00 PM"
        />
      </div>
      <div className="rounded-[14px] border border-[#e4e4e7] bg-white p-[17px]">
        <p className="flex items-center gap-2.5 text-[14px] text-[#2b2b33]">
          <Wallet size={14} strokeWidth={1.5} className="text-[#52525b]" />
          Earned from calls · Oct
        </p>
        <p className="mt-3 text-[30px] font-semibold leading-[36px] tracking-[-0.02em]">₹24,300</p>
        <p className="mt-[6px] text-[13px] text-[#888]">+18% vs September</p>
      </div>
    </>
  );
}
