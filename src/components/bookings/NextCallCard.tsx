import type { CallState } from "@/lib/mockBookings";

const copy: Record<
  CallState,
  { pill: string; time: string; note: string; button: string }
> = {
  soon: {
    pill: "Next call",
    time: "in 8 min",
    button: "Join call",
    note: "Check your camera and mic in the lobby before Kabir joins.",
  },
  live: {
    pill: "Live now",
    time: "Started 2 min ago",
    button: "Join now",
    note: "Kabir is waiting for you.",
  },
  later: {
    pill: "Next call",
    time: "in 2h 15m",
    button: "Opens at 3:50 PM",
    note: "You can join 10 minutes before the call.",
  },
};

const buttonClass: Record<CallState, string> = {
  soon: "bg-white text-[#18181b] hover:bg-[#f1f1f3] cursor-pointer",
  live: "bg-[#dc4a4a] text-white hover:bg-[#cc3f3f] cursor-pointer",
  later: "bg-[#2c2c33] text-[#d4d4d8] cursor-not-allowed",
};

export function NextCallCard({ state }: { state: CallState }) {
  const c = copy[state];
  return (
    <section className="rounded-[20px] bg-[#1b1b20] p-5 pb-[18px] text-white">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#2e2e36] px-[10px] py-[2px] text-[12px] leading-[17px] text-[#d4d4d8]">
          {c.pill}
        </span>
        <span className="text-[13px]">{c.time}</span>
      </div>
      <div className="mt-[14px] flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2e2e36] text-[15px] font-medium">
          K
        </span>
        <div>
          <p className="text-[17px] font-medium leading-[22px]">Kabir Singh</p>
          <p className="text-[13px] leading-[18px] text-[#c4c4cc]">
            Today · 4:00 PM · Video · 30 min
          </p>
        </div>
      </div>
      <button
        type="button"
        disabled={state === "later"}
        className={`mt-[14px] h-[33px] w-full rounded-[8px] text-[14px] font-semibold ${buttonClass[state]}`}
      >
        {c.button}
      </button>
      <p className="mt-3 text-[12px] leading-[16px] text-[#9a9aa4]">{c.note}</p>
    </section>
  );
}
