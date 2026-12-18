"use client";

import type { ReactNode } from "react";
import { CalendarDays, Clock, Video, Phone, Wallet, X } from "lucide-react";
import type { BookingRequest } from "@/lib/mockBookings";
import { Avatar } from "./parts";
import { useDialogBehavior } from "./useDialogBehavior";

function InfoRow({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex gap-[14px]">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#f4f4f6] text-[#52525b]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[13px] leading-[17px] text-[#666]">{label}</p>
        <p className="text-[16px] font-semibold leading-[22px] text-[#18181b]">{value}</p>
        {note && <p className="mt-[2px] text-[13px] leading-[17px] text-[#888]">{note}</p>}
      </div>
    </div>
  );
}

export function RequestDetailsDrawer({
  r,
  overlapNotice,
  onClose,
  onDecline,
}: {
  r: BookingRequest;
  overlapNotice: boolean;
  onClose: () => void;
  onDecline: () => void;
}) {
  useDialogBehavior(onClose);
  const first = r.name.split(" ")[0];
  const Kind = r.kind === "video" ? Video : Phone;
  const kindName = r.kind === "video" ? "Video" : "Voice";
  const when = r.when.replace(/ (AM|PM)$/, " $1 IST");

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${r.name}'s request`}
        className="absolute inset-y-0 right-0 flex w-full max-w-[500px] flex-col rounded-l-[20px] bg-white"
      >
        <div className="flex-1 overflow-y-auto px-7 pt-7">
          <div className="flex items-start gap-3.5">
            <Avatar name={r.name} size={52} />
            <div className="min-w-0 flex-1 pt-[2px]">
              <h2 className="text-[22px] font-semibold leading-[28px] tracking-[-0.01em] text-[#18181b]">
                {r.name}
              </h2>
              <p className="mt-[2px] text-[15px] leading-[20px] text-[#666]">
                {r.handle} · Fan since {r.fanSince}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="flex h-[22px] items-center rounded-full bg-[#f4f4f6] px-3 text-[13px] text-[#2b2b33]">
                  {r.history}
                </span>
                <span className="flex h-[22px] items-center gap-1.5 rounded-full bg-[#fff3e0] px-3 text-[13px] text-[#b45f06]">
                  <Clock size={12} strokeWidth={1.6} />
                  Respond in {r.respondIn}
                </span>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="cursor-pointer pt-1 text-[#2b2b33]"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <hr className="mt-5 border-[#e4e4e7]" />

          <div className="mt-6 flex flex-col gap-[19px]">
            <InfoRow
              icon={<Kind size={16} strokeWidth={1.5} />}
              label="Call"
              value={`${kindName} call · ${r.duration}`}
            />
            <InfoRow
              icon={<CalendarDays size={16} strokeWidth={1.5} />}
              label="When"
              value={when}
              note={
                overlapNotice
                  ? "1 other request for this time — the first one you accept gets the slot"
                  : undefined
              }
            />
            <InfoRow
              icon={<Wallet size={16} strokeWidth={1.5} />}
              label="Payment"
              value={`${r.price} paid`}
              note={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
            />
          </div>

          <div className="mt-6 rounded-[12px] bg-[#f4f4f6] px-[17px] py-4">
            <p className="text-[13px] font-medium text-[#52525b]">Message from {first}</p>
            <p className="mt-2 text-[16px] leading-[21px] text-[#2b2b33]">“{r.message}”</p>
          </div>
        </div>

        <div className="mx-7 flex justify-end gap-[10px] border-t border-[#e4e4e7] py-4">
          <button
            type="button"
            onClick={onDecline}
            className="h-[41px] cursor-pointer rounded-[10px] border border-[#e5484d] bg-white px-[22px] text-[15px] font-semibold text-[#e5484d] hover:bg-[#fff5f5]"
          >
            Decline
          </button>
          <button
            type="button"
            className="h-[41px] cursor-pointer rounded-[10px] bg-[#18181b] px-[22px] text-[15px] font-semibold text-white hover:bg-black"
          >
            Accept
          </button>
        </div>
      </aside>
    </div>
  );
}
