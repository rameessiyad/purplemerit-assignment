import type { Metadata } from "next";
import { HomeSkeleton } from "@/components/dashboard/HomeSkeleton";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return <HomeSkeleton />;
}
