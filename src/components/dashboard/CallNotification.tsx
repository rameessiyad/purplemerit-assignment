"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Video, X } from "lucide-react";

type Kind = "soon" | "live";

const REMIND_MS = 5 * 60 * 1000;

/**
 * Call alert pinned to the top-right of every dashboard page.
 * There is no backend, so it is switched on with ?notify=soon or ?notify=live.
 */
export function CallNotification() {
  const param = useSearchParams().get("notify");
  const kind: Kind | null = param === "soon" || param === "live" ? param : null;
  const [hidden, setHidden] = useState(false);
  const [snoozed, setSnoozed] = useState(0);

  // "Remind me in 5 min": hide now, bring it back after five minutes.
  useEffect(() => {
    if (!snoozed) return;
    const t = setTimeout(() => setHidden(false), REMIND_MS);
    return () => clearTimeout(t);
  }, [snoozed]);

  if (!kind || hidden) return null;
  const live = kind === "live";
  const dismiss = () => setHidden(true);

  return (
    <div
      role="alert"
      className="fixed right-4 top-6 z-50 w-[358px] max-w-[calc(100vw-32px)] rounded-[20px] border border-[#ececee] bg-white px-[17px] pb-[17px] pt-[17px] shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:right-6"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={dismiss}
        className="absolute right-[18px] top-[18px] cursor-pointer text-[#666]"
      >
        <X size={16} strokeWidth={1.5} />
      </button>

      <div className="flex gap-3 pr-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f4f6] text-[15px] font-medium text-[#2b2b33]">
          K
        </span>
        <div className="min-w-0">
          {live ? (
            <p className="flex items-center gap-1.5 text-[12px] font-medium uppercase leading-[16px] tracking-[0.04em] text-[#d12f2f]">
              <span className="h-[6px] w-[6px] rounded-full bg-[#e5484d]" />
              Live now
            </p>
          ) : (
            <p className="text-[12px] font-medium uppercase leading-[16px] tracking-[0.04em] text-[#52525b]">
              Starts in 10 min
            </p>
          )}
          <p className="mt-[2px] text-[16px] font-semibold leading-[20px] text-[#18181b]">
            {live ? "Kabir is waiting — your call has started" : "Your call with Kabir is coming up"}
          </p>
          <p className="mt-[2px] text-[13px] leading-[18px] text-[#666]">
            Kabir Singh · Video · 30 min
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            dismiss();
            // Dismiss (live) just closes; the soon alert comes back after five minutes.
            if (!live) setSnoozed((n) => n + 1);
          }}
          className="h-[34px] cursor-pointer rounded-[10px] border border-[#e4e4e7] bg-white text-[14px] font-semibold text-[#18181b] hover:bg-[#fafafa]"
        >
          {live ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <button
          type="button"
          className={`flex h-[34px] cursor-pointer items-center justify-center gap-2 rounded-[10px] text-[14px] font-semibold text-white ${
            live ? "bg-[#dc4a4a] hover:bg-[#cc3f3f]" : "bg-[#18181b] hover:bg-black"
          }`}
        >
          <Video size={14} strokeWidth={1.7} />
          {live ? "Join now" : "Open lobby"}
        </button>
      </div>
    </div>
  );
}
