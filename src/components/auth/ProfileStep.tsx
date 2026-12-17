"use client";

import { useRef, useState } from "react";
import { Plus, TriangleAlert, User } from "lucide-react";
import { FieldError } from "@/components/auth/FieldError";
import { authSubmitAccent, authSubmitBlocked, authSubmitDark } from "@/components/auth/authStyles";
import { isUsernameTaken, suggestUsernames } from "@/lib/mockAccounts";
import type { Profile } from "@/lib/profileStore";

type ProfileStepProps = {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
  onPickFile: (file: File) => void;
  onContinue: () => void;
};

const field =
  "h-[54px] w-full rounded-[8px] border border-[#dcdcdf] bg-white px-4 text-[16px] text-[#2b2b33] outline-none transition-colors placeholder:text-[#777] focus:border-[#8a8a92]";
const PHOTO_REQUIRED = "A profile photo is required";
const PHOTO_INVALID = "This file is too large. Please use a PNG or JPG under 5MB.";
const MAX_BYTES = 5 * 1024 * 1024;
const label = "mb-1.5 block text-[13px] font-medium leading-4 text-[#555]";

export function ProfileStep({ profile, onChange, onPickFile, onContinue }: ProfileStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [usernameTaken, setUsernameTaken] = useState(false);
  const { firstName, lastName, username, avatar } = profile;
  const canContinue = [firstName, lastName, username].every((v) => v.trim().length > 0);

  return (
    <form
      className="px-6 pb-12 pt-12 sm:px-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canContinue) return;
        if (isUsernameTaken(username)) {
          setUsernameTaken(true);
          return;
        }
        if (!avatar) setPhotoError(PHOTO_REQUIRED);
        else onContinue();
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
          {photoError && (
            <span
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#df4a52]"
              aria-hidden="true"
            />
          )}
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
            if (!file) return;
            if (file.size > MAX_BYTES || !["image/png", "image/jpeg"].includes(file.type)) {
              setPhotoError(PHOTO_INVALID);
              return;
            }
            onPickFile(file);
            e.target.value = "";
          }}
        />
      </div>

      {photoError && (
        <p
          role="alert"
          className="mt-6 flex items-center justify-center gap-[7px] text-[12px] leading-4 text-[#a32020]"
        >
          <TriangleAlert size={14} strokeWidth={1.5} className="shrink-0 text-[#d6393f]" aria-hidden="true" />
          {photoError}
        </p>
      )}

      <div className={`grid grid-cols-2 gap-3 ${avatar && !photoError ? "mt-[23px]" : "mt-[25px]"}`}>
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
          onChange={(e) => {
            onChange({ username: e.target.value.replace(/\s/g, "") });
            setUsernameTaken(false);
          }}
          aria-invalid={usernameTaken}
          className={`${field} ${usernameTaken ? "border-[#d92d20]! focus:border-[#d92d20]!" : ""}`}
        />
        {usernameTaken && (
          <>
            <FieldError className="mt-1.5">This username is already taken.</FieldError>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="text-[12px] leading-4 text-[#777]">Try:</span>
              {suggestUsernames(firstName, lastName, username).map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    onChange({ username: name });
                    setUsernameTaken(false);
                  }}
                  className="h-[21px] cursor-pointer rounded-full bg-[#ececec] px-[9px] text-[12px] leading-none text-[#222] transition-colors hover:bg-[#e2e2e2]"
                >
                  {name}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="mt-6 truncate text-center text-[12px] leading-4 text-[#777]">
        creators.app/{username || "username"}
      </p>

      <button
        type="submit"
        disabled={!canContinue}
        aria-disabled={photoError ? true : undefined}
        className={`${photoError ? authSubmitBlocked : avatar ? authSubmitAccent : authSubmitDark} mt-6`}
      >
        Continue
      </button>
    </form>
  );
}
