// Fully regenerated glassmorphism + gradient Admin Panel layout
// Next.js RootLayout with TailwindCSS

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Footer from "./components/ui/footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Welcome Back",
  description: "Glassy gradient dashboard layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-gray-800
          bg-gradient-to-br from-[#d7eaff] via-[#f3e6ff] to-[#ffe6f1] min-h-screen`}
      >
        <main className="">{children}</main>
      </body>
    </html>
  );
}
