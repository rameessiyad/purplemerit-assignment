import type { ButtonHTMLAttributes } from "react";

type Variant = "dark" | "primary" | "outline";

const variants: Record<Variant, string> = {
  // Header CTA
  dark: "h-[33px] px-4 bg-[#1f1f1f] text-white hover:bg-black",
  // Hero primary
  primary: "h-[41px] px-6 bg-[#4a4a4a] text-white hover:bg-[#3a3a3a]",
  // Hero secondary
  outline:
    "h-[42px] px-6 bg-white text-[#444] border border-[#999] hover:bg-[#f5f5f5]",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[4px] text-[14px] leading-none transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
