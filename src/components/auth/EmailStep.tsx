"use client";

import { Smartphone } from "lucide-react";
import { AppleIcon, GoogleIcon } from "@/components/icons/BrandIcons";
import { authInput, authSubmit } from "@/components/auth/authStyles";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialBtn =
  "flex h-[42px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[8px] border border-[#e2e2e5] bg-[#fafaf9] text-[14px] font-medium text-[#222] transition-colors hover:bg-[#f2f2f0]";

type EmailStepProps = {
  email: string;
  onEmailChange: (value: string) => void;
  onContinue: () => void;
};

export function EmailStep({ email, onEmailChange, onContinue }: EmailStepProps) {
  const canContinue = EMAIL_RE.test(email.trim());

  return (
    <>
      <form
        className="px-6 pt-12 sm:px-12"
        onSubmit={(e) => {
          e.preventDefault();
          if (canContinue) onContinue();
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
          onChange={(e) => onEmailChange(e.target.value)}
          className={`${authInput} mt-[25px]`}
        />

        <button type="submit" disabled={!canContinue} className={`${authSubmit} mt-6`}>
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
    </>
  );
}
