import type { ReactNode } from "react";

type ChannelLabelRowProps = {
  label: string;
  htmlFor: string;
  toggleLabel: string;
  toggleIcon: ReactNode;
  onToggle: () => void;
};

/** "Email" / "Mobile number" label with the switch-method link on the right. */
export function ChannelLabelRow({
  label,
  htmlFor,
  toggleLabel,
  toggleIcon,
  onToggle,
}: ChannelLabelRowProps) {
  return (
    <div className="mt-7 flex h-5 items-center justify-between text-[14px] leading-5">
      <label htmlFor={htmlFor} className="font-semibold text-[#2b2b33]">
        {label}
      </label>
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#5a5a63] hover:text-[#2b2b33]"
      >
        {toggleIcon}
        {toggleLabel}
      </button>
    </div>
  );
}
