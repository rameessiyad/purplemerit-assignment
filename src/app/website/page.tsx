import type { Metadata } from "next";
import { WebsiteBuilder } from "@/components/website/WebsiteBuilder";

export const metadata: Metadata = {
  title: "Here's your website",
};

export default function WebsitePage() {
  return <WebsiteBuilder />;
}
