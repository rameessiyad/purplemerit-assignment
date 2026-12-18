import type { Metadata } from "next";
import { BookingsGate } from "@/components/bookings/BookingsGate";
import { BookingsLanding } from "@/components/bookings/BookingsLanding";

export const metadata: Metadata = { title: "Bookings" };

export default function BookingsPage() {
  return (
    <BookingsGate>
      <BookingsLanding />
    </BookingsGate>
  );
}
