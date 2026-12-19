"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigationGuard } from "./NavigationGuard";
import {
  BookOpen,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Handshake,
  House,
  Images,
  Menu,
  MessageCircleMore,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; icon: LucideIcon; href?: string; badge?: number };

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { label: "Home", icon: House, href: "/home" },
      { label: "Bookings", icon: CalendarDays, href: "/bookings" },
      { label: "Messages", icon: MessageCircleMore },
      { label: "Analytics", icon: ChartColumn },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", icon: Handshake, badge: 3 },
      { label: "DM Automation", icon: Zap },
      { label: "Scheduling Posts", icon: Images },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", icon: Wallet },
      { label: "Learn & Earn", icon: BookOpen },
    ],
  },
];

const itemClass =
  "flex h-[44px] w-full items-center gap-2 rounded-[8px] border px-3 text-left text-[15px] text-[#2b2b33]";

function NavItem({ item, active, onNavigate }: { item: Item; active: boolean; onNavigate: () => void }) {
  const Icon = item.icon;
  const guard = useNavigationGuard();
  const cls = `${itemClass} ${
    active ? "border-[#e2e2e6] bg-white" : "border-transparent hover:bg-white/60"
  }`;
  const content = (
    <>
      <Icon size={16} strokeWidth={1.6} className="shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge ? (
        <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#e5484d] text-[12px] leading-none text-white">
          {item.badge}
        </span>
      ) : null}
    </>
  );
  // Only Bookings has a screen so far; the other entries are inert.
  return item.href ? (
    <Link
      href={item.href}
      onClick={(e) => {
        onNavigate();
        guard.intercept(e, item.href!);
      }}
      className={cls}
      aria-current={active ? "page" : undefined}>
      {content}
    </Link>
  ) : (
    <button type="button" className={`${cls} cursor-pointer`}>
      {content}
    </button>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  // Below lg the sidebar is an off-canvas drawer opened from a top bar.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <div className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-3 border-b border-[#e2e2e6] bg-[#f7f7fa] px-4 lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] text-[#2b2b33] hover:bg-white"
      >
        <Menu size={20} strokeWidth={1.6} />
      </button>
      <span className="h-6 w-6 rounded-[6px] bg-[#1b1b20]" />
      <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#1b1b20]">Creators.app</span>
    </div>
    {open && (
      <div
        className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    )}
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[270px] shrink-0 flex-col overflow-y-auto border-r border-[#e2e2e6] bg-[#f7f7fa] px-6 pb-6 pt-6 transition-transform lg:sticky lg:top-0 lg:z-auto lg:translate-x-0 lg:overflow-visible lg:transition-none ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center gap-2 px-0.5">
        <span className="h-6 w-6 rounded-[6px] bg-[#1b1b20]" />
        <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#1b1b20]">
          Creators.app
        </span>
      </div>

      <p className="mt-[22px] text-[12px] uppercase text-[#6b6b76]">Your website</p>
      <button
        type="button"
        className="mt-3 flex h-[54px] w-full cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#e2e2e6] bg-white px-3.5 text-left"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1b1b20] text-[12px] font-medium text-white">
          AK
        </span>
        <span className="flex-1 text-[14px] text-[#2b2b33]">creators.app/aanya</span>
        <ChevronRight size={16} className="text-[#55555f]" />
      </button>

      <nav className="mt-[22px] flex flex-col gap-[22px]">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-[9px] text-[12px] uppercase text-[#6b6b76]">{group.label}</p>
            <div className="flex flex-col gap-[0px]">
              {group.items.map((item) => (
                <NavItem
                  key={item.label}
                  item={item}
                  active={!!item.href && pathname.startsWith(item.href)}
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="mt-auto flex h-[62px] w-full cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#e2e2e6] bg-white px-3 text-left"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1b1b20] text-[12px] font-medium text-white">
          KD
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] leading-[18px] text-[#2b2b33]">Karina Dang</span>
          <span className="block truncate text-[12px] leading-[16px] text-[#6b6b76]">
            karinadang.design@gmail.com
          </span>
        </span>
        <span className="flex flex-col text-[#55555f]">
          <ChevronUp size={14} />
          <ChevronDown size={14} />
        </span>
      </button>
    </aside>
    </>
  );
}
