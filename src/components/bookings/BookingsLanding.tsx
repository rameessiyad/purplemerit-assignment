import Link from "next/link";
import { ArrowUpRight, CalendarDays, Handshake } from "lucide-react";

function PreviewCard() {
  return (
    <div className="absolute left-[-63px] top-[-24px] w-[262px] -translate-x-1/2 -translate-y-1/2 rotate-[3deg] rounded-[14px] bg-white p-3.5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f1f1f3] text-[10px] font-medium text-[#2b2b33]">
          P
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold leading-[17px] text-[#18181b]">Priya Sharma</p>
          <p className="whitespace-nowrap text-[11px] leading-[14px] text-[#666]">
            Video · 30 min · Thu 4:00 PM
          </p>
        </div>
        <p className="self-start text-[14px] font-semibold text-[#18181b]">₹1,500</p>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <span className="flex h-[34px] items-center justify-center rounded-[8px] border border-[#e4e4e7] text-[14px] font-medium text-[#18181b]">
          Decline
        </span>
        <span className="flex h-[34px] items-center justify-center rounded-[8px] bg-[#18181b] text-[14px] font-medium text-white">
          Accept
        </span>
      </div>
    </div>
  );
}

function HeroIllustration() {
  const rings = [420, 300, 180];
  return (
    // Anchor = centre of the rings: 186px from the hero's right edge, vertically centred.
    <div className="pointer-events-none absolute right-[186px] top-1/2 hidden h-0 w-0 xl:block" aria-hidden>
      {rings.map((size) => (
        <span
          key={size}
          className="absolute rounded-full border border-white/10"
          style={{ width: size, height: size, left: -size / 2, top: -size / 2 }}
        />
      ))}
      <PreviewCard />
      <span className="absolute left-0 top-[73px] flex h-[26px] -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 text-[12px] font-semibold text-[#18181b]">
        <Handshake size={12} strokeWidth={1.8} />
        Nike wants a collab call
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-[#1b1b20] px-6 py-12 sm:px-14 sm:py-[56px]">
      <HeroIllustration />
      <div className="relative max-w-[560px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#a1a1aa]">
          Bookings · 1:1 calls
        </p>
        <h2 className="mt-[18px] text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[40px] sm:leading-[46px]">
          Get paid for your time, and let brands come to you
        </h2>
        <p className="mt-7 max-w-[520px] text-[16px] leading-[25px] text-[#d4d4d8]">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
          the hours and prices — and approve every request.
        </p>
        <Link
          href="/bookings/availability"
          className="mt-6 inline-flex h-[48px] items-center gap-2.5 rounded-[10px] bg-white px-7 text-[16px] font-medium text-[#18181b] hover:bg-[#f1f1f3]"
        >
          Set up bookings
          <ArrowUpRight size={16} />
        </Link>
        <p className="mt-6 text-[13px] text-[#8d8d96]">
          Takes about 3 minutes. Nothing goes live until you share your link.
        </p>
      </div>
    </section>
  );
}

function GetStarted() {
  return (
    <section className="mt-5 overflow-hidden rounded-[20px] border border-[#e4e4e7]">
      <header className="flex h-[52px] items-center justify-between border-b border-[#e4e4e7] px-7">
        <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-[#52525b]">
          Get started · 2 steps + 2 s optional
        </p>
        <div className="flex items-center gap-3 text-[13px] text-[#52525b]">
          <span className="flex gap-1">
            <span className="h-[3px] w-[27px] rounded-full bg-[#e4e4e7]" />
            <span className="h-[3px] w-[27px] rounded-full bg-[#e4e4e7]" />
          </span>
          0 of 2 done
        </div>
      </header>
      <div className="grid md:grid-cols-2">
        <div className="min-h-[204px] border-b border-[#e4e4e7] p-7 md:border-b-0 md:border-r">
          <Step n={1} />
          <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.01em]">
            Set your hours &amp; prices
          </h3>
          <p className="mt-3 text-[15px] leading-[21px] text-[#666]">
            Pick when people can book you and what each call costs — all on one page.
          </p>
          <Link
            href="/bookings/availability"
            className="mt-[22px] inline-flex h-[33px] items-center gap-2 rounded-[8px] bg-[#18181b] px-[15px] text-[14px] font-medium text-white hover:bg-black"
          >
            <CalendarDays size={14} strokeWidth={1.6} />
            Set hours &amp; prices
          </Link>
        </div>
        <div className="p-7">
          <Step n={2} />
          <h3 className="mt-3.5 flex items-center gap-2 text-[18px] font-semibold tracking-[-0.01em]">
            Let AI take brand calls
            <span className="rounded-[8px] bg-[#f4f4f6] px-2 py-[3px] text-[12px] font-normal text-[#3f3f46]">
              Optional
            </span>
          </h3>
          <p className="mt-3 text-[15px] leading-[21px] text-[#666]">
            Your AI agent talks in your voice, finds out budget and timeline, and sends you a
            summary.
          </p>
        </div>
      </div>
    </section>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-[#f4f4f6] text-[13px] font-medium">
      {n}
    </span>
  );
}

export function BookingsLanding() {
  return (
    <div className="px-5 pb-12 pt-10 sm:px-10">
      <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">Bookings</h1>
      <p className="mt-1 text-[15px] text-[#666]">Get booked for 1:1 calls by fans and brands.</p>
      <div className="mt-[26px]">
        <Hero />
        <GetStarted />
      </div>
    </div>
  );
}
