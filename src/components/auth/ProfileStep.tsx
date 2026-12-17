"use client";

import { useRef } from "react";
import { Plus, User } from "lucide-react";
import { authSubmitAccent } from "@/components/auth/authStyles";
import type { Profile } from "@/lib/profileStore";

type ProfileStepProps = {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
  onPickFile: (file: File) => void;
  onContinue: () => void;
};

const field =
  "h-[54px] w-full rounded-[8px] border border-[#dcdcdf] bg-white px-4 text-[16px] text-[#2b2b33] outline-none transition-colors placeholder:text-[#777] focus:border-[#8a8a92]";
const label = "mb-1.5 block text-[13px] font-medium leading-4 text-[#555]";

export function ProfileStep({ profile, onChange, onPickFile, onContinue }: ProfileStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const { firstName, lastName, username, avatar } = profile;
  const canContinue = [firstName, lastName, username].every((v) => v.trim().length > 0);

  return (
    <form
      className="px-6 pb-12 pt-12 sm:px-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (canContinue) onContinue();
      }}
    >
      <h2
        id="signin-title"
        className="text-center text-[24px] font-bold leading-9 tracking-[-0.02em] text-[#2b2b33]"
      >
        Complete your profile
      </h2>
      <p className="mt-[21px] text-center text-[13px] leading-5 text-[#666]">
        This is how fans will see you.
      </p>

      <div className="mt-[22px] flex flex-col items-center">
        <div className={`relative ${avatar ? "h-[85px] w-[85px]" : "h-[90px] w-[90px]"}`}>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label={avatar ? "Replace profile photo" : "Upload profile photo"}
            className="flex h-full w-full cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#d4d4d4]"
          >
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="Profile photo" className="h-full w-full object-cover" />
            ) : (
              <User size={30} strokeWidth={2} className="text-[#8a8a8a]" aria-hidden="true" />
            )}
          </button>
          {!avatar && (
            <span
              className="pointer-events-none absolute bottom-0 right-0 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#2b2b33] text-white"
              aria-hidden="true"
            >
              <Plus size={11} strokeWidth={3} />
            </span>
          )}
        </div>
        {avatar && (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-3 cursor-pointer text-[13px] leading-4 text-[#555] underline underline-offset-2 hover:text-black"
          >
            Replace Photo
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onPickFile(file);
            e.target.value = "";
          }}
        />
      </div>

      <div className={`grid grid-cols-2 gap-3 ${avatar ? "mt-[23px]" : "mt-[25px]"}`}>
        <div>
          <label htmlFor="first-name" className={label}>
            First Name
          </label>
          <input
            id="first-name"
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="last-name" className={label}>
            Last Name
          </label>
          <input
            id="last-name"
            autoComplete="family-name"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            className={field}
          />
        </div>
      </div>

      <div className="mt-[29px]">
        <label htmlFor="username" className={label}>
          Username
        </label>
        <input
          id="username"
          autoComplete="username"
          autoCapitalize="none"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => onChange({ username: e.target.value.replace(/\s/g, "") })}
          className={field}
        />
      </div>

      <p className="mt-6 truncate text-center text-[12px] leading-4 text-[#777]">
        creators.app/{username || "username"}
      </p>

      <button type="submit" disabled={!canContinue} className={`${authSubmitAccent} mt-6`}>
        Continue
      </button>
    </form>
  );
}
