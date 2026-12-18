"use client";

import { useId } from "react";
import { useDialogBehavior } from "./useDialogBehavior";

type Props = {
  body: string;
  discardLabel?: string;
  saveLabel: string;
  stayLabel: string;
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
};

export function UnsavedChangesDialog({
  body,
  discardLabel = "Discard",
  saveLabel,
  stayLabel,
  onDiscard,
  onSave,
  onStay,
}: Props) {
  useDialogBehavior(onStay);
  const titleId = useId();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/45" onClick={onStay} aria-hidden />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[440px] rounded-[20px] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
      >
        <h2 id={titleId} className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em]">
          Save changes to availability?
        </h2>
        <p className="mt-3 text-[15px] leading-[21px] text-[#666]">{body}</p>
        <div className="mt-5 grid grid-cols-2 gap-[10px]">
          <button
            type="button"
            onClick={onDiscard}
            className="h-[42px] cursor-pointer rounded-[10px] border border-[#e4e4e7] bg-white text-[15px] font-semibold hover:bg-[#fafafa]"
          >
            {discardLabel}
          </button>
          <button
            type="button"
            onClick={onSave}
            className="h-[42px] cursor-pointer rounded-[10px] bg-[#18181b] text-[15px] font-semibold text-white hover:bg-black"
          >
            {saveLabel}
          </button>
        </div>
        <button
          type="button"
          onClick={onStay}
          className="mx-auto mt-[14px] block cursor-pointer text-[14px] font-semibold"
        >
          {stayLabel}
        </button>
      </div>
    </div>
  );
}
