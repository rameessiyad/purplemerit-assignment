import type { CSSProperties } from "react";
import { BadgeCheck, ChevronDown, ImageIcon, Pin, Send, User } from "lucide-react";

type SitePreviewProps = {
  username: string;
  avatar: string | null;
  accent: string;
  fontFamily: string;
};

const WARM = "bg-[#f1efec]";
const MEDIA = "flex items-center justify-center bg-[#cfcdc8] text-[#4a4a4a]";

function Media() {
  return (
    <div className={MEDIA}>
      <ImageIcon size={9} strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}

function PostMeta({ children }: { children: React.ReactNode }) {
  return <p className="text-[7px] leading-[10px] text-[#8a8a8a]">{children}</p>;
}

export function SitePreview({ username, avatar, accent, fontFamily }: SitePreviewProps) {
  const vars = { "--accent": accent, fontFamily } as CSSProperties;

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-[20px] border border-[#e6e4e0] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.06)] xl:h-[760px]">
      {/* Browser chrome */}
      <div className={`flex h-11 shrink-0 items-center ${WARM} px-[14px]`}>
        <div className="flex gap-[7px]" aria-hidden="true">
          <span className="h-[9px] w-[9px] rounded-full bg-[#d0cfcc]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#d0cfcc]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#d0cfcc]" />
        </div>
        <div className="ml-[9px] flex h-6 items-center rounded-full bg-white px-3 text-[12px] text-[#444]">
          creators.app/{username}
        </div>
      </div>

      {/* Website content */}
      <div className="site-scroll flex-1 overflow-auto" style={vars}>
        <div className="min-w-[660px] text-[#222]">
          {/* Site nav */}
          <div className="flex h-[39px] items-center border-b border-[#e6e6e6] px-[22px] text-[8.5px]">
            <span className="border-b-2 border-[#222] pb-[2px] font-bold leading-3">Home</span>
            <span className="ml-[18px] font-semibold leading-3">Exclusive</span>
            <div className="ml-auto flex items-center gap-[13px]">
              <span className="font-medium">Log In</span>
              <span className="flex h-[27px] w-[45px] items-center justify-center rounded-[4px] bg-[var(--accent)] font-bold text-white">
                Join
              </span>
              <Send size={10} strokeWidth={1.5} className="text-[#555]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-[210px_minmax(0,1fr)_164px] gap-[13px] px-11 pb-6 pt-7">
            {/* Profile column */}
            <div>
              <div className={`relative h-[340px] overflow-hidden rounded-[12px] ${WARM}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cover-sunset.svg"
                  alt=""
                  className="h-[218px] w-full rounded-[12px] object-cover"
                />
                <div className="absolute left-1/2 top-[188px] h-[60px] w-[60px] -translate-x-1/2 rounded-full border-2 border-[var(--accent)] bg-white p-[2px]">
                  {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatar} alt="" className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#d4d4d4]">
                      <User size={20} strokeWidth={2} className="text-[#8a8a8a]" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="absolute inset-x-0 top-[251px] flex items-center justify-center gap-1">
                  <span className="text-[13px] font-medium leading-4">Maya Chen</span>
                  <BadgeCheck size={10} strokeWidth={1.5} className="text-[#555]" aria-hidden="true" />
                </div>
                <p className="absolute inset-x-[13px] top-[276px] text-center text-[7px] leading-[10px] text-[#666]">
                  Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s
                  helping me build a life that feels good, one mindful step at a time{" "}
                  <span className="font-bold text-[var(--accent)]">see more</span>
                </p>

                <div className="absolute inset-x-3 bottom-0 flex gap-[6px]">
                  <span className="flex h-[26px] flex-1 items-center justify-center rounded-[4px] bg-[var(--accent)] text-[8.5px] font-bold text-white">
                    Send Enquiry
                  </span>
                  <span className="flex h-[26px] w-[88px] items-center justify-center gap-1 rounded-[4px] bg-white text-[8.5px] font-medium">
                    Connect
                    <ChevronDown size={8} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className={`mt-[14px] h-[78px] overflow-hidden rounded-[10px] ${WARM} px-[7px] pt-[7px]`}>
                <p className="text-[9px] font-semibold leading-3">Highlights</p>
                <div className="mt-[8px] flex gap-[5px]">
                  {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map((t) => (
                    <div key={t} className="flex w-8 shrink-0 flex-col items-center">
                      <span
                        className="h-[30px] w-8 rounded-[4px]"
                        style={{
                          backgroundColor: "#f6f5f3",
                          backgroundImage:
                            "conic-gradient(#e7e5e1 25%, transparent 0 50%, #e7e5e1 0 75%, transparent 0)",
                          backgroundSize: "6px 6px",
                        }}
                        aria-hidden="true"
                      />
                      <span className="mt-[5px] text-[5.5px] leading-[7px] text-[#777]">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Feed column */}
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[8px] font-medium">
                <span className="flex h-[22px] items-center rounded-full bg-[#2b2b33] px-[10px] font-bold text-white">
                  All
                </span>
                <span className="flex h-[22px] items-center rounded-full border border-[#e5e5e5] bg-white px-[9px]">
                  Members Only
                </span>
                <span className="flex h-[22px] items-center rounded-full border border-[#e5e5e5] bg-white px-[9px]">
                  Public
                </span>
              </div>

              <p className="mt-[6px] text-[8px] font-medium leading-[10px]">Recent</p>
              <div className="mt-[10px] flex items-center gap-1">
                <Pin size={8} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[7px] font-semibold leading-[10px] text-[#444]">Pinned</span>
                <span className="text-[7px] leading-[10px] text-[#999]">1h ago</span>
              </div>

              <div className="mt-[8px] grid h-[186px] grid-cols-[2.8fr_1fr_1fr] grid-rows-2 gap-[2px] overflow-hidden rounded-[8px] bg-white">
                <div className={`row-span-2 ${MEDIA}`}>
                  <ImageIcon size={9} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <Media />
                <Media />
                <Media />
                <div className="flex items-center justify-center bg-[#555] text-[14px] font-bold text-white">
                  +3
                </div>
              </div>
              <p className="mt-[7px] text-[8.5px] leading-[10px]">
                Sunday market haul + what&apos;s in my studio bag this week
              </p>

              <div className="mt-[17px] border-t border-[#e8e8e8] pt-[9px]">
                <PostMeta>2h ago</PostMeta>
                <p className="mt-[6px] text-[8.5px] leading-[11px]">
                  Three things I wish someone told me before my first year of teaching yoga: your
                  body will not look like your students&apos; bodies, rest is a practice not a
                  reward, and the…
                </p>
                <p className="mt-[4px] text-[7.5px] font-bold leading-[10px]">see more</p>
              </div>

              <div className="mt-[10px] border-t border-[#e8e8e8] pt-[8px]">
                <PostMeta>5h ago</PostMeta>
                <div className="mt-[4px] grid h-[186px] grid-cols-[175fr_124fr] grid-rows-2 gap-[2px] overflow-hidden rounded-[8px] bg-white">
                  <div className={`row-span-2 ${MEDIA}`}>
                    <ImageIcon size={9} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <Media />
                  <Media />
                </div>
                <p className="mt-[7px] text-[8.5px] leading-[10px]">Studio shoot</p>
              </div>

              <div className="mt-[13px] border-t border-[#e8e8e8] pt-[8px]">
                <PostMeta>18h ago</PostMeta>
              </div>
            </div>

            {/* Right column */}
            <div>
              <div
                className="relative h-[153px] overflow-hidden rounded-[10px] text-white"
                style={{
                  background:
                    "linear-gradient(165deg, color-mix(in srgb, var(--accent) 78%, #000) 0%, color-mix(in srgb, var(--accent) 28%, #000) 100%)",
                }}
              >
                <span className="absolute -right-12 -top-10 h-[140px] w-[140px] rounded-full bg-white/10" />
                <span className="absolute left-[10px] top-[11px] flex h-[13px] items-center gap-1 rounded-[4px] bg-white/20 px-[6px] text-[5.5px] font-bold uppercase leading-none tracking-[0.04em]">
                  <span className="h-[4px] w-[4px] rounded-full bg-[#ff5a3c]" />
                  Upcoming Event
                </span>
                <p className="absolute left-[10px] right-[10px] top-[84px] text-[10.5px] font-bold leading-[13.5px]">
                  Live Q&amp;A: Building a Slow Morning Routine
                </p>
                <p className="absolute left-[10px] top-[118px] text-[7px] leading-[10px] text-white/70">
                  Sun, Aug 24 · 7:00 PM
                </p>
                <span className="absolute left-[10px] top-[125px] flex h-4 w-[65px] items-center justify-center rounded-[4px] bg-white text-[7.5px] font-bold text-black">
                  Set Reminder
                </span>
              </div>
              <div className="mt-[3px] flex h-[9px] items-center justify-center gap-[3px]" aria-hidden="true">
                <span className="h-1 w-2 rounded-full bg-[#2b2b33]" />
                <span className="h-[3px] w-[3px] rounded-full bg-[#c4c4c4]" />
                <span className="h-[3px] w-[3px] rounded-full bg-[#c4c4c4]" />
              </div>

              <div className="mt-[11px] flex items-center justify-between">
                <p className="text-[10px] font-medium leading-3">Subscriptions</p>
                <p className="text-[7px] font-bold leading-3">View all ›</p>
              </div>

              {[
                { name: "Community", price: "₹199", note: "Community posts & Lives" },
                { name: "Inner Circle", price: "₹599", note: "Everything + 1:1 access" },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`mt-2 h-[97px] rounded-[8px] ${WARM} px-[11px] pt-[10px]`}
                >
                  <p className="text-[8px] font-semibold leading-[13px]">{plan.name}</p>
                  <p className="mt-[3px] leading-4">
                    <span className="text-[12px] font-bold">{plan.price}</span>
                    <span className="ml-[2px] text-[7px] text-[#777]">/mo</span>
                  </p>
                  <p className="mt-[2px] text-[6.5px] leading-[10px] text-[#777]">{plan.note}</p>
                  <span className="mt-[8px] flex h-[27px] items-center justify-center rounded-[4px] bg-[var(--accent)] text-[8.5px] font-bold text-white">
                    Subscribe
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
