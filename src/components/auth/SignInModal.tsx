"use client";

import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";
import { AppleIcon, GoogleIcon } from "@/components/icons/BrandIcons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const canContinue = EMAIL_RE.test(email.trim());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-white/80 p-4 backdrop-blur-[4px]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signin-title"
        className="my-auto w-full max-w-[560px] rounded-[24px] border border-[#ececec] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.10)]"
      >
        <form
          className="px-6 pt-12 sm:px-12"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          {/* Avatar placeholder (transparent checkerboard) */}
          <div
            className="mx-auto h-[72px] w-[72px] rounded-full bg-[#f4f4f4]"
            style={{
              backgroundImage:
                "conic-gradient(#ebebeb 25%, transparent 0 50%, #ebebeb 0 75%, transparent 0)",
              backgroundSize: "12px 12px",
            }}
            aria-hidden="true"
          />

          <h2
            id="signin-title"
            className="mt-6 text-center text-[20px] font-semibold leading-7 tracking-[-0.02em] text-[#2b2b33]"
          >
            Welcome to Creators.app
          </h2>
          <p className="mt-[6px] text-center text-[14px] leading-5 text-[#666]">
            Please sign in or sign up below.
          </p>

          <div className="mt-7 flex h-5 items-center justify-between text-[14px] leading-5">
            <label htmlFor="signin-email" className="font-semibold text-[#2b2b33]">
              Email
            </label>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#5a5a63] hover:text-[#2b2b33]"
            >
              <Smartphone size={14} strokeWidth={1.75} aria-hidden="true" />
              Use Mobile Number
            </button>
          </div>

          <input
            id="signin-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-[25px] h-14 w-full rounded-[8px] border border-[#dcdcdf] bg-white px-4 text-[16px] text-[#2b2b33] outline-none transition-colors placeholder:text-[#777] focus:border-[#8a8a92]"
          />

          <button
            type="submit"
            disabled={!canContinue}
            className="mt-6 h-12 w-full cursor-pointer rounded-[8px] bg-[#1f1f1f] text-[15px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:bg-[#e5e5e7] disabled:text-[#a5a5ab]"
          >
            Continue with Email
          </button>
        </form>

        <div className="mt-8 border-t border-[#ececec] px-6 pb-12 pt-8 sm:px-12">
          <button type="button" className={socialBtn}>
            <GoogleIcon className="h-5 w-5" />
            Sign in with Google
          </button>
          <button type="button" className={`${socialBtn} mt-3`}>
            <AppleIcon className="h-5 w-5 text-black" />
            Sign in with Apple
          </button>
        </div>
      </div>
    </div>
  );
}

const socialBtn =
  "flex h-[42px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[8px] border border-[#e2e2e5] bg-[#fafaf9] text-[14px] font-medium text-[#222] transition-colors hover:bg-[#f2f2f0]";
