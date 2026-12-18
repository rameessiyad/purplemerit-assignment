import { useSyncExternalStore } from "react";

const KEY = "creators.bookingsSetUp";

/** Remembers that availability has been saved, so /bookings shows the dashboard instead of the intro. */
export function markBookingsSetUp() {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // Storage unavailable: the intro simply keeps showing.
  }
}

const subscribe = () => () => {};

/** null until the client has read storage (server render), then true / false. */
export function useBookingsSetUp(): boolean | null {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY) === "1",
    () => null,
  );
}
