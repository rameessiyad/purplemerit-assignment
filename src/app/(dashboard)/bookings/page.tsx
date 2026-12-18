import type { Metadata } from "next";
import { BookingsLanding } from "@/components/bookings/BookingsLanding";

export const metadata: Metadata = { title: "Bookings" };

export default function BookingsPage() {
  return <BookingsLanding />;
}
