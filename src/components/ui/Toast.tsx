import type { ReactNode } from "react";

/** Green status toast pinned to the bottom centre of the viewport. */
export function Toast({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="fixed bottom-[30px] left-1/2 z-[60] flex h-[41px] max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-[10px] bg-[#2d9b62] pl-[18px] pr-4 text-[14px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
    >
      {children}
    </div>
  );
}
