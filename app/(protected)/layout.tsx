// Fully regenerated glassmorphism + gradient Admin Panel layout
// Next.js RootLayout with TailwindCSS

"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "../globals.css";
import Footer from "../components/ui/footer";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loading from "../components/ui/loading";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Welcome Back",
//   description: "Glassy gradient dashboard layout",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return <Loading />;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-gray-800
          bg-gradient-to-br from-[#d7eaff] via-[#f3e6ff] to-[#ffe6f1] min-h-screen`}
      >
        <div className="flex h-screen w-screen overflow-hidden p-4 gap-4">
          {/* Sidebar */}
          <aside
            className="w-64 rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl
            backdrop-blur-2xl border border-white/20
            bg-gradient-to-br from-[#F47B20]/90 via-[#f5862e]/85 to-[#f79a4a]/80"
          >
            <div className="space-y-6">
              <h1 className="text-2xl font-bold drop-shadow">Gayati Restro</h1>

              <nav className="flex flex-col gap-2">
                {[
                  { label: "Dashboard", link: "/dashboard" },
                  { label: "Bills", link: "/bills" },
                  { label: "Products", link: "/itemList" },
                  { label: "Orders", link: "/orders" },
                  { label: "Settings", link: "/settings" },
                ].map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    className="px-4 py-2 rounded-xl
                    bg-white/20 hover:bg-white/30 transition
                    border border-white/20 backdrop-blur-lg shadow-sm"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* <div className="w-full flex justify-center">
              <div className="w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center font-semibold shadow-lg">
                N
              </div>
            </div> */}
          </aside>

          {/* Main Area */}
          <div className="flex-1 flex flex-col gap-4">
            {/* Header */}
            <header
              className="h-20 rounded-3xl shadow-xl
              backdrop-blur-xl border border-white/20
              bg-gradient-to-br from-white/60 to-white/40
              flex items-center justify-between px-8"
            >
              <p className="text-gray-700 font-medium text-lg">
                Welcome back 👋
              </p>

              <button
                className="px-5 py-2 rounded-xl bg-orange-400 text-white font-semibold shadow hover:opacity-90 transition"
                onClick={() => {
                  localStorage.clear();
                  router.replace("/login");
                }}
              >
                Logout
              </button>
            </header>

            {/* Page Content */}
            <main
              className="flex-1 overflow-y-auto p-8 rounded-3xl shadow-xl backdrop-blur-2xl
              border border-white/20 bg-gradient-to-br from-white/70 to-white/50"
            >
              {children}
            </main>

            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
