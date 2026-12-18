import { Clock, Ellipsis, Video } from "lucide-react";
import { upcoming, type CallState, type UpcomingCall } from "@/lib/mockBookings";
import { KindIcon } from "./RequestsSection";
import { Avatar, SectionLabel } from "./parts";

function DateTile({ call }: { call: UpcomingCall }) {
  return (
    <div
      className={`flex h-[54px] w-14 shrink-0 flex-col items-center justify-center rounded-[8px] ${
        call.today ? "bg-[#18181b] text-white" : "bg-[#f4f4f6] text-[#2b2b33]"
      }`}
    >
      <span
        className={`text-[11px] font-medium uppercase leading-[14px] tracking-[0.04em] ${
          call.today ? "text-white" : "text-[#777]"
        }`}
      >
        {call.day}
      </span>
      <span className="text-[20px] font-semibold leading-[24px]">{call.date}</span>
    </div>
  );
}

function TodayActions({ state }: { state: CallState }) {
  if (state === "later") {
    return (
      <span className="flex items-center gap-2 text-[13px] text-[#2b2b33]">
        <Clock size={13} strokeWidth={1.5} />
        Starts in 2h 15m
      </span>
    );
  }
  const live = state === "live";
  return (
    <>
      <span
        className={`flex h-7 items-center gap-2 rounded-full px-3 text-[13px] font-medium ${
          live ? "bg-[#fdecec] text-[#d12f2f]" : "bg-[#e8f6ee] text-[#1d8a4e]"
        }`}
      >
        {live ? (
          <span className="h-[6px] w-[6px] rounded-full bg-[#d12f2f]" />
        ) : (
          <Clock size={13} strokeWidth={1.6} />
        )}
        {live ? "Live" : "Starts in 8 min"}
      </span>
      <button
        type="button"
        className={`flex h-[33px] cursor-pointer items-center gap-2 rounded-[8px] px-[17px] text-[14px] font-semibold text-white ${
          live ? "bg-[#dc4a4a] hover:bg-[#cc3f3f]" : "bg-[#18181b] hover:bg-black"
        }`}
      >
        <Video size={15} strokeWidth={1.6} />
        {live ? "Join now" : "Join"}
      </button>
    </>
  );
}

export function UpcomingSection({ state }: { state: CallState }) {
  return (
    <section>
      <div className="mt-[22px]">
        <SectionLabel count={upcoming.length}>Upcoming</SectionLabel>
      </div>
      <ul className="mt-3 overflow-hidden rounded-[16px] border border-[#e4e4e7] bg-white">
        {upcoming.map((c) => (
          <li
            key={c.id}
            className="flex h-[87px] items-center gap-4 border-b border-[#e4e4e7] px-[21px] last:border-b-0"
          >
            <DateTile call={c} />
            <div className="flex min-w-0 flex-1 items-start gap-1">
              <Avatar name={c.name} size={28} />
              <div className="min-w-0">
                <p className="text-[15px] font-semibold leading-[22px] text-[#18181b]">{c.name}</p>
                <p className="mt-[2px] flex items-center gap-2 text-[14px] leading-[20px] text-[#666]">
                  <KindIcon kind={c.kind} size={14} />
                  <span className="truncate">{c.summary}</span>
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {c.today ? (
                <TodayActions state={state} />
              ) : (
                <button
                  type="button"
                  className="h-[33px] cursor-pointer rounded-[8px] border border-[#e4e4e7] bg-white px-[17px] text-[14px] font-semibold hover:bg-[#fafafa]"
                >
                  Details
                </button>
              )}
              <button
                type="button"
                aria-label="More"
                className="ml-1 cursor-pointer text-[#52525b]"
              >
                <Ellipsis size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {/* The design shows no confirmation step for this yet, so it does nothing. */}
      <div className="mt-11 flex justify-center">
        <button
          type="button"
          className="h-[46px] cursor-pointer rounded-[10px] bg-[#e8494e] px-7 text-[15px] font-medium text-white hover:bg-[#d93d42]"
        >
          Cancel all upcoming calls
        </button>
      </div>
    </section>
  );
}
