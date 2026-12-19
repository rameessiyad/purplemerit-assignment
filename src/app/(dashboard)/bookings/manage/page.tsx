import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingsDashboard } from "@/components/bookings/BookingsDashboard";
import { callStates } from "@/lib/mockBookings";

export const metadata: Metadata = { title: "Bookings" };

async function ManageBookings({ searchParams }: { searchParams: Promise<{ call?: string }> }) {
  // ?call=soon | live | later switches the next-call state (design shows all three).
  const { call } = await searchParams;
  const state = callStates.find((s) => s === call) ?? "soon";
  return <BookingsDashboard state={state} />;
}

export default function ManageBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ call?: string }>;
}) {
  // searchParams is runtime data, so it must be read inside a Suspense boundary.
  return (
    <Suspense>
      <ManageBookings searchParams={searchParams} />
    </Suspense>
  );
}
