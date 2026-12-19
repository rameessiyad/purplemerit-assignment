"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CropStep } from "@/components/auth/CropStep";
import { EmailStep } from "@/components/auth/EmailStep";
import { OtpStep } from "@/components/auth/OtpStep";
import { PasswordStep } from "@/components/auth/PasswordStep";
import { PhoneStep } from "@/components/auth/PhoneStep";
import { UploadFailedCard } from "@/components/auth/UploadFailedCard";
import { RecoveryStep } from "@/components/auth/RecoveryStep";
import { ProfileStep } from "@/components/auth/ProfileStep";
import { saveProfile, type Profile } from "@/lib/profileStore";
import { isExistingAccount } from "@/lib/mockAccounts";

type Step = "email" | "phone" | "login" | "signup" | "otp" | "forgot" | "forgotSent" | "profile" | "crop";

const NARROW_STEPS: Step[] = ["profile", "crop"];

export function SignInModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profile, setProfile] = useState<Profile>({
    firstName: "",
    lastName: "",
    username: "",
    avatar: null,
  });
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [uploadFailed, setUploadFailed] = useState(false);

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

  const closeCrop = () => {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc(null);
    setStep("profile");
  };

  const steps = (
    <>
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
      <PasswordStep
        mode={step}
        email={email}
        onBack={() => setStep("email")}
        onSubmit={
          step === "signup"
            ? () => setStep("profile")
            : () => {
                onClose();
                router.push("/home");
              }
        }
        onForgotPassword={() => setStep("forgot")}
      />
    )}
    {(step === "forgot" || step === "forgotSent") && (
      <RecoveryStep
        mode={step === "forgot" ? "request" : "sent"}
        email={email}
        onBack={() => setStep(step === "forgot" ? "login" : "forgot")}
        onEdit={() => setStep("email")}
        onSendLink={() => setStep("forgotSent")}
        onBackToLogin={() => setStep("login")}
        onResend={() => {
          // No backend yet.
        }}
      />
    )}
    {step === "otp" && (
      <OtpStep
        phone={phone.trim()}
        onBack={() => setStep("phone")}
        onVerify={() => setStep("profile")}
      />
    )}
    {step === "profile" && (
      <ProfileStep
        profile={profile}
        onChange={(patch) => setProfile((p) => ({ ...p, ...patch }))}
        onPickFile={(file) => {
          setCropSrc(URL.createObjectURL(file));
          setStep("crop");
        }}
        onContinue={() => {
          saveProfile(profile);
          onClose();
          router.push("/website");
        }}
      />
    )}
    {step === "crop" && cropSrc && (
      <CropStep
        src={cropSrc}
        onCancel={closeCrop}
        onFail={() => setUploadFailed(true)}
        onSave={(dataUrl) => {
          setProfile((p) => ({ ...p, avatar: dataUrl }));
          closeCrop();
        }}
      />
    )}
    </>
  );

  const overlay =
    "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-white/80 p-4 backdrop-blur-[4px]";
  const card = "rounded-[24px] border border-[#ececec] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.10)]";

  if (uploadFailed) {
    // Upload-failed dialog stacked over the (inert) profile card.
    return (
      <div className={overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div className="relative my-auto w-full max-w-[440px]">
          <div inert aria-hidden="true" className={card}>
            <ProfileStep
              profile={profile}
              onChange={() => {}}
              onPickFile={() => {}}
              onContinue={() => {}}
            />
          </div>
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="upload-failed-title"
            className="absolute inset-x-0 top-1/2 -translate-y-[calc(50%+45px)] rounded-[24px] border border-[#ececec] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
          >
            <UploadFailedCard
              onCancel={() => {
                setUploadFailed(false);
                closeCrop();
              }}
              onRetry={() => setUploadFailed(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signin-title"
        className={`my-auto w-full ${card} ${
          NARROW_STEPS.includes(step) ? "max-w-[440px]" : "max-w-[560px]"
        }`}
      >
        {steps}
      </div>
    </div>
  );
}
