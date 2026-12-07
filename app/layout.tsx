
import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali } from "next/font/google";
import { Phone, Mail } from "lucide-react";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const hind = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const noto = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "শাহ সুফিয়া মমতাজিয়া তহবিলে খেদমত",
  description:
    "মানবতার সেবায়, আধ্যাত্মিক ও সামাজিক কল্যাণে আপনার পবিত্র অংশীদারিত্ব",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${hind.variable} ${noto.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-slate-50">
        {/* Top Bar */}
        <div className="bg-[#064E3B] text-white text-xs py-2">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <div className="flex gap-4">
              <a
                href="tel:+8801700000000"
                className="flex items-center gap-1.5 hover:text-[#D97706] transition"
              >
                <Phone size={12} />
                +৮৮০ ১৭০০-০০০০০০
              </a>

              <a
                href="mailto:info@shahsufiafund.org"
                className="hidden sm:flex items-center gap-1.5 hover:text-[#D97706] transition"
              >
                <Mail size={12} />
                info@shahsufiafund.org
              </a>
            </div>

            <span className="cursor-pointer hover:text-[#D97706] transition">
              বাংলা
            </span>
          </div>
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
