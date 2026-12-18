import type { ReactNode } from "react";

export function SectionLabel({ children, count }: { children: ReactNode; count: number }) {
  return (
    <h2 className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[#52525b]">
      {children}
      <span className="flex h-[21px] min-w-[22px] items-center justify-center rounded-full bg-[#f4f4f6] px-1.5 text-[12px] font-semibold tracking-normal text-[#18181b]">
        {count}
      </span>
    </h2>
  );
}

/** Initial-letter avatar; no profile photos are available yet. */
export function Avatar({ name, size }: { name: string; size: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[#f4f4f6] text-[12px] font-medium text-[#2b2b33]"
      style={{ width: size, height: size }}
    >
      {name[0]}
    </span>
  );
}
