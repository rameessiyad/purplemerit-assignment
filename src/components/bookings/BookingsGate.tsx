"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useBookingsSetUp } from "@/lib/bookingSetup";

/** First-time intro until availability has been saved; after that /bookings shows the booking status page. */
export function BookingsGate({ children }: { children: ReactNode }) {
  const setUp = useBookingsSetUp();
  const router = useRouter();

  useEffect(() => {
    if (setUp) router.replace("/bookings/manage");
  }, [setUp, router]);

  return setUp === false ? <>{children}</> : null;
}
