import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthModalProvider } from "@/components/auth/AuthModalProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Assignment",
  description: "Frontend assignment",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col"><AuthModalProvider>{children}</AuthModalProvider></body>
    </html>
  );
}
