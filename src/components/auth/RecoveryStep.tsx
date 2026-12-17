"use client";

import { StepHeader } from "@/components/auth/StepHeader";
import { authSubmit } from "@/components/auth/authStyles";

type RecoveryStepProps = {
  mode: "request" | "sent";
  email: string;
  onBack: () => void;
  onEdit: () => void;
  onSendLink: () => void;
  onBackToLogin: () => void;
  onResend: () => void;
};

export function RecoveryStep({
  mode,
  email,
  onBack,
  onEdit,
  onSendLink,
  onBackToLogin,
  onResend,
}: RecoveryStepProps) {
  const sent = mode === "sent";

  return (
    <form
      className="px-6 py-12 sm:px-12"
      onSubmit={(e) => {
        e.preventDefault();
        if (sent) onBackToLogin();
        else onSendLink();
      }}
    >
      <StepHeader email={email} onBack={onBack} onEdit={onEdit} />

      <h2 id="signin-title" className="mt-[26px] text-[16px] font-medium leading-6 text-[#2b2b33]">
        {sent ? "Check your inbox" : "Reset your password"}
      </h2>
      <p className="mt-[9px] text-[15px] leading-5 text-[#666]">
        {sent
          ? `We've sent a password reset link to ${email}.`
          : "We'll send a reset link to the email above."}
      </p>

      <button type="submit" className={`${authSubmit} mt-[26px]`}>
        {sent ? "Back to Log In" : "Send Reset Link"}
      </button>

      {sent && (
        <p className="mt-6 text-[12px] leading-4 text-[#666]">
          Didn&apos;t get it?{" "}
          <button
            type="button"
            onClick={onResend}
            className="cursor-pointer hover:text-[#111] hover:underline"
          >
            Resend link
          </button>
        </p>
      )}
    </form>
  );
}
