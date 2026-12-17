"use client";

import { Mail } from "lucide-react";
import { ChannelLabelRow } from "@/components/auth/ChannelLabelRow";
import { WelcomeHeader } from "@/components/auth/WelcomeHeader";
import { authInput, authSubmit } from "@/components/auth/authStyles";

type PhoneStepProps = {
  phone: string;
  onPhoneChange: (value: string) => void;
  onSendCode: () => void;
  onUseEmail: () => void;
};

export function PhoneStep({ phone, onPhoneChange, onSendCode, onUseEmail }: PhoneStepProps) {
  const canSend = phone.replace(/\D/g, "").length >= 10;

  return (
    <form
      className="px-6 pb-8 pt-12 sm:px-12"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSend) onSendCode();
      }}
    >
      <WelcomeHeader />

      <ChannelLabelRow
        label="Mobile number"
        htmlFor="signin-phone"
        toggleLabel="Use Email"
        toggleIcon={<Mail size={14} strokeWidth={1.75} aria-hidden="true" />}
        onToggle={onUseEmail}
      />

      <input
        id="signin-phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+91 00000 00000"
        value={phone}
        onChange={(e) => onPhoneChange(e.target.value.replace(/[^\d+\s-]/g, ""))}
        className={`${authInput} mt-[25px]`}
      />

      <button type="submit" disabled={!canSend} className={`${authSubmit} mt-6`}>
        Send Code
      </button>
    </form>
  );
}
