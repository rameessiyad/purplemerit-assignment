"use client";

import { useEffect, useState } from "react";
import { EmailStep } from "@/components/auth/EmailStep";
import { OtpStep } from "@/components/auth/OtpStep";
import { PasswordStep } from "@/components/auth/PasswordStep";
import { PhoneStep } from "@/components/auth/PhoneStep";
import { isExistingAccount } from "@/lib/mockAccounts";

type Step = "email" | "phone" | "login" | "signup" | "otp";

export function SignInModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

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
        {step === "email" && (
          <EmailStep
            email={email}
            onEmailChange={setEmail}
            onContinue={() => setStep(isExistingAccount(email) ? "login" : "signup")}
            onUseMobile={() => setStep("phone")}
          />
        )}
        {step === "phone" && (
          <PhoneStep
            phone={phone}
            onPhoneChange={setPhone}
            onSendCode={() => setStep("otp")}
            onUseEmail={() => setStep("email")}
          />
        )}
        {(step === "login" || step === "signup") && (
          <PasswordStep mode={step} email={email} onBack={() => setStep("email")} />
        )}
        {step === "otp" && <OtpStep phone={phone.trim()} onBack={() => setStep("phone")} />}
      </div>
    </div>
  );
}
