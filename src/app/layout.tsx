import type { Metadata } from "next";
import { DM_Sans, Figtree, Geist, Inter, Urbanist } from "next/font/google";
import { AuthModalProvider } from "@/components/auth/AuthModalProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Site-builder font options (used by the "Make it yours" panel and the preview).
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], preload: false });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], preload: false });
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: "Assignment",
  description: "Frontend assignment",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthModalProvider>{children}</AuthModalProvider>
      </body>
    </html>
  );
}
