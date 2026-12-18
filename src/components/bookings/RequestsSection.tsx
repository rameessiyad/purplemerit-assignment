"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Check, ChevronRight, Clock, Phone, Video } from "lucide-react";
import { Toast } from "@/components/ui/Toast";
import { requests, type BookingRequest, type CallKind } from "@/lib/mockBookings";
import { DeclineDialog } from "./DeclineDialog";
import { RequestDetailsDrawer } from "./RequestDetailsDrawer";
import { useRequests } from "./RequestsState";
import { Avatar, SectionLabel } from "./parts";

export function KindIcon({ kind, size = 13 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "video" ? Video : Phone;
  return <Icon size={size} strokeWidth={1.5} className="shrink-0" />;
}

type CardProps = {
  r: BookingRequest;
  notice?: boolean;
  selected?: boolean;
  onView: () => void;
  onDecline: () => void;
};

function RequestCard({ r, notice, selected, onView, onDecline }: CardProps) {
  return (
    <article
      className={`rounded-[16px] border bg-white px-[21px] pb-[22px] pt-[17px] ${
        selected ? "border-[#18181b] ring-1 ring-[#18181b]" : "border-[#e4e4e7]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <Avatar name={r.name} size={28} />
            <span className="text-[17px] font-semibold leading-[22px] text-[#18181b]">{r.name}</span>
            <span className="ml-3 flex items-center gap-1.5 text-[13px] text-[#2b2b33]">
              <KindIcon kind={r.kind} />
              {r.kind === "video" ? "Video" : "Voice"} · {r.duration}
            </span>
          </div>
          <p className="mt-[3px] pl-8 text-[14px] leading-[20px] text-[#666]">
            {r.handle} · {r.history}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <p className="text-[18px] font-semibold leading-[22px] text-[#18181b]">{r.price}</p>
          <span className="mt-[6px] flex h-5 items-center gap-1.5 rounded-full bg-[#fff3e0] px-[11px] text-[12px] text-[#b45f06]">
            <Clock size={11} strokeWidth={1.6} />
            Respond in {r.respondIn}
          </span>
        </div>
      </div>

      <p className="mt-[3px] flex items-center gap-2 text-[14px] font-medium text-[#2b2b33]">
        <CalendarDays size={14} strokeWidth={1.5} className="text-[#52525b]" />
        {r.when}
      </p>
      {notice && (
        <p className="mt-2 inline-flex h-[22px] items-center gap-2 rounded-[6px] bg-[#f4f4f6] px-[10px] text-[12px] text-[#2b2b33]">
          <Clock size={12} strokeWidth={1.5} />1 other request for this time · the first one you
          accept gets the slot
        </p>
      )}
      <p className="mt-2 text-[14px] leading-[20px] text-[#52525b]">“{r.preview}”</p>

      <div className="mt-[14px] flex items-center justify-between">
        <button
          type="button"
          onClick={onView}
          className="flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-[#2b2b33]"
        >
          View details
          <ChevronRight size={13} />
        </button>
        <div className="flex gap-[10px]">
          <button
            type="button"
            onClick={onDecline}
            className="h-[33px] cursor-pointer rounded-[8px] border border-[#e4e4e7] bg-white px-[17px] text-[14px] font-semibold hover:bg-[#fafafa]"
          >
            Decline
          </button>
          <button
            type="button"
            className="flex h-[33px] cursor-pointer items-center gap-2 rounded-[8px] bg-[#18181b] px-[17px] text-[14px] font-semibold text-white hover:bg-black"
          >
            <Check size={14} strokeWidth={2} />
            Accept
          </button>
        </div>
      </div>
    </article>
  );
}

export function RequestsSection({ overlapNotice }: { overlapNotice?: boolean }) {
  const { declined, setDeclined } = useRequests();
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [decliningId, setDecliningId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: string } | null>(null);

  const visible = requests.filter((r) => !declined.includes(r.id));
  const viewing = requests.find((r) => r.id === viewingId) ?? null;
  const declining = requests.find((r) => r.id === decliningId) ?? null;
  const toastRequest = requests.find((r) => r.id === toast?.id);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  // Frontend only: declining just hides the request locally and offers Undo.
  const confirmDecline = (id: string) => {
    setDeclined((d) => [...d, id]);
    setDecliningId(null);
    setViewingId(null);
    setToast({ id });
  };
  const undo = () => {
    if (!toast) return;
    setDeclined((d) => d.filter((x) => x !== toast.id));
    setToast(null);
  };

  return (
    <section>
      <div className="mt-[22px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <SectionLabel count={visible.length}>Needs your response</SectionLabel>
        <p className="text-[12px] text-[#888]">
          Unanswered requests expire after 48h, or 2h before the call
        </p>
      </div>
      <div className="mt-3 flex flex-col gap-[13px]">
        {visible.map((r) => (
          <RequestCard
            key={r.id}
            r={r}
            notice={overlapNotice && r.id === "priya"}
            selected={viewingId === r.id}
            onView={() => setViewingId(r.id)}
            onDecline={() => setDecliningId(r.id)}
          />
        ))}
      </div>

      {viewing && (
        <RequestDetailsDrawer
          r={viewing}
          overlapNotice={!!overlapNotice && viewing.id === "priya"}
          onClose={() => {
            // Escape belongs to the decline dialog while it is stacked on top.
            if (!decliningId) setViewingId(null);
          }}
          onDecline={() => setDecliningId(viewing.id)}
        />
      )}
      {declining && (
        <DeclineDialog
          r={declining}
          onCancel={() => setDecliningId(null)}
          onConfirm={() => confirmDecline(declining.id)}
        />
      )}
      {toast && toastRequest && (
        <Toast>
          <Check size={16} strokeWidth={2} />
          <span>
            Request declined · {toastRequest.name.split(" ")[0]} is refunded {toastRequest.price}
          </span>
          <button type="button" onClick={undo} className="cursor-pointer font-semibold underline">
            Undo
          </button>
        </Toast>
      )}
    </section>
  );
}
