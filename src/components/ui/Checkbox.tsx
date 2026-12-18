import { Check } from "lucide-react";

type Props = {
  checked: boolean;
  onChange?: () => void;
  label: string;
  disabled?: boolean;
  size?: number;
};

export function Checkbox({ checked, onChange, label, disabled, size = 20 }: Props) {
  const on = checked && !disabled;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center rounded-[5px] border ${
        on
          ? "cursor-pointer border-[#18181b] bg-[#18181b] text-white"
          : disabled
            ? "border-[#d4d4d8] bg-[#f4f4f6] text-[#b0b0b8]"
            : "cursor-pointer border-[#d4d4d8] bg-white"
      }`}
    >
      {checked && <Check size={size - 6} strokeWidth={2.5} />}
    </button>
  );
}
