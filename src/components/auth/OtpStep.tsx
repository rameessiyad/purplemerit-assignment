"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FieldError } from "@/components/auth/FieldError";
import { authSubmit } from "@/components/auth/authStyles";
import { MOCK_OTP } from "@/lib/mockAccounts";

const LENGTH = 6;
const RESEND_SECONDS = 30;

const formatTime = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type OtpStepProps = {
  phone: string;
  onBack: () => void;
  onVerify: () => void;
};

export function OtpStep({ phone, onBack, onVerify }: OtpStepProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [error, setError] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  const focusAt = (i: number) => inputs.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  const fill = (start: number, raw: string) => {
    const chars = raw.replace(/\D/g, "").slice(0, LENGTH - start).split("");
    if (chars.length === 0) return;
    setError(false);
    setDigits((prev) => {
      const next = [...prev];
      chars.forEach((c, k) => (next[start + k] = c));
      return next;
    });
    focusAt(start + chars.length);
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i]) {
      e.preventDefault();
      setError(false);
      setDigits((prev) => prev.map((d, k) => (k === i - 1 ? "" : d)));
      focusAt(i - 1);
    } else if (e.key === "ArrowLeft") focusAt(i - 1);
    else if (e.key === "ArrowRight") focusAt(i + 1);
  };

  const complete = digits.every(Boolean);

  return (
    <form
      className="px-6 py-12 sm:px-12"
      onSubmit={(e) => {
        e.preventDefault();
        if (!complete) return;
        if (digits.join("") === MOCK_OTP) onVerify();
        else setError(true);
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

      <h2 id="signin-title" className="mt-[26px] text-[16px] font-medium leading-6 text-[#2b2b33]">
        Enter verification code
      </h2>
      <p className="mt-[9px] text-[15px] leading-5 text-[#666]">
        We sent a 6-digit code to {phone}.
      </p>

      <div className="mt-[26px] flex justify-between gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1}`}
            value={d}
            maxLength={LENGTH}
            onChange={(e) => fill(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onFocus={(e) => e.target.select()}
            aria-invalid={error}
            className={`h-14 w-full max-w-14 rounded-[8px] border bg-white text-center text-[20px] outline-none transition-colors ${
              error
                ? "border-[#d92d20] text-[#d12f2f]"
                : "border-[#dcdcdf] text-[#111] focus:border-[#8a8a92]"
            }`}
          />
        ))}
      </div>

      {error && <FieldError className="mt-6">That code didn&apos;t match. Try again.</FieldError>}

      <p className="mt-6 text-center text-[12px] leading-4 text-[#666]">
        Didn&apos;t get a code?{" "}
        {secondsLeft > 0 ? (
          <span className="text-[#111]">Resend in {formatTime(secondsLeft)}</span>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSecondsLeft(RESEND_SECONDS);
              setDigits(Array(LENGTH).fill(""));
              setError(false);
              focusAt(0);
            }}
            className="cursor-pointer text-[#111] underline-offset-2 hover:underline"
          >
            Resend
          </button>
        )}
      </p>

      <button type="submit" disabled={!complete} className={`${authSubmit} mt-6`}>
        Verify
      </button>
    </form>
  );
}
