"use client";

import { useId, useState } from "react";
import { Check, Wallet, X } from "lucide-react";
import type { BookingRequest } from "@/lib/mockBookings";
import { useDialogBehavior } from "./useDialogBehavior";

const reasons = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

const MAX = 300;

export function DeclineDialog({
  r,
  onCancel,
  onConfirm,
}: {
  r: BookingRequest;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useDialogBehavior(onCancel);
  const [reason, setReason] = useState(reasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const titleId = useId();
  const first = r.name.split(" ")[0];
  const [day, range] = r.when.split(" · ");
  const [start, end] = range.split(" – ");
  const startLabel = /AM|PM/.test(start) ? start : `${start} ${end.slice(-2)}`;
  const summary = `${day} · ${startLabel} · ${
    r.kind === "video" ? "Video" : "Voice"
  } · ${r.duration} · ${r.price}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/45" onClick={onCancel} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-full w-full max-w-[560px] overflow-y-auto rounded-[20px] bg-white p-7"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onCancel}
          className="absolute right-7 top-8 cursor-pointer text-[#2b2b33]"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
        <h2 id={titleId} className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em]">
          Decline {first}’s request?
        </h2>
        <p className="mt-[2px] text-[14px] text-[#666]">{summary}</p>

        <p className="mt-[22px] text-[14px] font-medium">Reason</p>
        <div className="mt-2 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Reason">
          {reasons.map((x) => (
            <button
              key={x}
              type="button"
              role="radio"
              aria-checked={reason === x}
              onClick={() => setReason(x)}
              className={`h-[31px] cursor-pointer rounded-full border px-[13px] text-[14px] ${
                reason === x
                  ? "border-[#18181b] bg-[#18181b] text-white"
                  : "border-[#e4e4e7] bg-white text-[#18181b] hover:bg-[#fafafa]"
              }`}
            >
              {x}
            </button>
          ))}
        </div>

        <p className="mt-[22px] text-[14px] font-medium">
          Message for {first} <span className="font-normal text-[#666]">(optional)</span>
        </p>
        <p className="mt-[3px] text-[13px] text-[#666]">
          {first} will see this. A short note on why helps.
        </p>
        <div className="relative mt-2">
          <textarea
            value={message}
            maxLength={MAX}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="block h-[90px] w-full resize-none rounded-[10px] border border-[#d4d4d8] px-[14px] pb-7 pt-3 text-[14px] leading-[21px] outline-none placeholder:text-[#a1a1aa] focus:border-2 focus:border-[#18181b] focus:px-[13px] focus:pt-[11px]"
          />
          <span className="pointer-events-none absolute bottom-2 right-3 text-[12px] text-[#999]">
            {message.length} / {MAX}
          </span>
        </div>

        <label className="mt-4 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(e) => setSendLink(e.target.checked)}
            className="peer sr-only"
          />
          <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-[#d4d4d8] bg-white text-white peer-checked:border-[#18181b] peer-checked:bg-[#18181b] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5b2fff]/40">
            {sendLink && <Check size={14} strokeWidth={2.5} />}
          </span>
          <span>
            <span className="block text-[15px] font-medium leading-[20px]">
              Send my booking link so {first} can pick another time
            </span>
            <span className="block text-[13px] leading-[18px] text-[#666]">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        <p className="mt-4 flex items-center gap-3 rounded-[8px] bg-[#f4f4f6] px-4 py-[9px] text-[13px] text-[#2b2b33]">
          <Wallet size={14} strokeWidth={1.5} className="shrink-0" />
          {first} is refunded {r.price} automatically. The slot opens up for others.
        </p>

        <div className="mt-6 flex justify-end gap-[10px]">
          <button
            type="button"
            onClick={onCancel}
            className="h-[41px] cursor-pointer rounded-[10px] border border-[#e4e4e7] bg-white px-[23px] text-[15px] font-semibold hover:bg-[#fafafa]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[41px] cursor-pointer rounded-[10px] bg-[#e0504f] px-6 text-[15px] font-semibold text-white hover:bg-[#d03f3e]"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
