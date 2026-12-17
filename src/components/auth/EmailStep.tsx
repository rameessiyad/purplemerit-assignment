"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { AppleIcon, GoogleIcon } from "@/components/icons/BrandIcons";
import { FieldError } from "@/components/auth/FieldError";
import { ChannelLabelRow } from "@/components/auth/ChannelLabelRow";
import { WelcomeHeader } from "@/components/auth/WelcomeHeader";
import { authInput, authSubmit } from "@/components/auth/authStyles";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialBtn =
  "flex h-[42px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[8px] border border-[#e2e2e5] bg-[#fafaf9] text-[14px] font-medium text-[#222] transition-colors hover:bg-[#f2f2f0]";

type EmailStepProps = {
  email: string;
  onEmailChange: (value: string) => void;
  onContinue: () => void;
  onUseMobile: () => void;
};

export function EmailStep({ email, onEmailChange, onContinue, onUseMobile }: EmailStepProps) {
  const [error, setError] = useState(false);

  return (
    <>
      <form
        noValidate
        className="px-6 pt-12 sm:px-12"
        onSubmit={(e) => {
          e.preventDefault();
          if (EMAIL_RE.test(email.trim())) onContinue();
          else setError(true);
        }}
      >
        <WelcomeHeader />

        <ChannelLabelRow
          label="Email"
          htmlFor="signin-email"
          toggleLabel="Use Mobile Number"
          toggleIcon={<Smartphone size={14} strokeWidth={1.75} aria-hidden="true" />}
          onToggle={onUseMobile}
        />

        <input
          id="signin-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => {
            onEmailChange(e.target.value);
            setError(false);
          }}
          aria-invalid={error}
          className={`${authInput} mt-[25px] ${error ? "border-[#d92d20]! focus:border-[#d92d20]!" : ""}`}
        />
        {error && <FieldError className="mt-6">Please enter a valid email address.</FieldError>}

        <button type="submit" disabled={email.trim() === ""} className={`${authSubmit} mt-6`}>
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
