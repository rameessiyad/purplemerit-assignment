"use client";

import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { authInput, authSubmit } from "@/components/auth/authStyles";

export type PasswordMode = "login" | "signup";

const COPY = {
  login: {
    heading: "Enter your password",
    subtitle: "Welcome back! Enter your password to continue.",
    placeholder: "Enter your password",
    submit: "Log In",
    autoComplete: "current-password",
    minLength: 1,
  },
  signup: {
    heading: "Create a password",
    subtitle: "You're creating a new Creators.app account.",
    placeholder: "Create a password",
    submit: "Create Account",
    autoComplete: "new-password",
    minLength: 8,
  },
} as const;

type PasswordStepProps = {
  mode: PasswordMode;
  email: string;
  onBack: () => void;
  /** Called on submit. Omitted for login until the post-login screen exists. */
  onSubmit?: () => void;
};

export function PasswordStep({ mode, email, onBack, onSubmit }: PasswordStepProps) {
  const copy = COPY[mode];
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  return (
    <form
      className="px-6 py-12 sm:px-12"
      onSubmit={(e) => {
        e.preventDefault();
        if (password.length >= copy.minLength) onSubmit?.();
      }}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="flex h-4 w-4 cursor-pointer items-center justify-center text-[#444] hover:text-black"
      >
        <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>

      <div className="mt-6 flex h-[54px] items-center justify-between rounded-[8px] bg-[#f0efec] px-4">
        <span className="truncate text-[16px] text-[#2b2b33]">{email}</span>
        <button
          type="button"
          onClick={onBack}
          className="ml-3 cursor-pointer text-[15px] font-semibold text-[#111] hover:opacity-70"
        >
          Edit
        </button>
      </div>

      <h2
        id="signin-title"
        className="mt-[26px] text-[16px] font-medium leading-6 text-[#2b2b33]"
      >
        {copy.heading}
      </h2>
      <p className="mt-[9px] text-[15px] leading-5 text-[#666]">{copy.subtitle}</p>

      <div className="relative mt-[26px]">
        <input
          type={visible ? "text" : "password"}
          autoComplete={copy.autoComplete}
          placeholder={copy.placeholder}
          aria-label="Password"
          aria-describedby={mode === "signup" ? "password-hint" : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`${authInput} pr-12`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-[15px] top-1/2 flex -translate-y-1/2 cursor-pointer items-center text-[#222]"
        >
          {visible ? (
            <EyeOff size={18} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Eye size={18} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {mode === "login" ? (
        <div className="mt-2.5 flex justify-end">
          <button
            type="button"
            className="cursor-pointer text-[15px] font-semibold leading-5 text-[#111] hover:opacity-70"
          >
            Forgot password?
          </button>
        </div>
      ) : (
        <p id="password-hint" className="mt-3 text-[12px] leading-4 text-[#6b6b72]">
          Use 8+ characters with a mix of letters, numbers &amp; symbols.
        </p>
      )}

      <button
        type="submit"
        disabled={password.length < copy.minLength}
        className={`${authSubmit} ${mode === "login" ? "mt-[26px]" : "mt-6"}`}
      >
        {copy.submit}
      </button>
    </form>
  );
}
