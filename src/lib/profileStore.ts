import { useMemo, useSyncExternalStore } from "react";

export type Profile = {
  firstName: string;
  lastName: string;
  username: string;
  avatar: string | null;
};

const KEY = "creators.profile";

/** Keeps the onboarding profile across the client-side navigation to /website. */
export function saveProfile(profile: Profile) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    // Storage may be full (large avatar) or unavailable; the next screen falls back to defaults.
  }
}

const subscribe = () => () => {};
const getSnapshot = () => sessionStorage.getItem(KEY);
const getServerSnapshot = () => null;

export function useStoredProfile(): Profile | null {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => (raw ? (JSON.parse(raw) as Profile) : null), [raw]);
}
