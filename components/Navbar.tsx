
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Info,
  Wallet,
  HandHeart,
  Calculator,
  ShieldCheck,
  Phone,
  Heart,
  Menu,
  X,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

const LOGO =
  "https://i.ibb.co.com/5gbgGQZm/Whats-App-Image-2026-12-07-at-1-26-24-PM.jpg";

const navLinks = [
  { label: "হোম", href: "/", icon: Home },
  { label: "আমাদের সম্পর্কে", href: "/about", icon: Info },
  { label: "তহবিলসমূহ", href: "/funds", icon: Wallet },
  { label: "কার্যক্রম", href: "/impact", icon: HandHeart },
  { label: "যাকাত ক্যালকুলেটর", href: "/zakat", icon: Calculator },
  { label: "স্বচ্ছতা", href: "/transparency", icon: ShieldCheck },
  { label: "যোগাযোগ", href: "/contact", icon: Phone },
];

const mobileLinks = [
  { label: "হোম", href: "/", icon: Home },
  { label: "তহবিল", href: "/funds", icon: Wallet },
  { label: "কার্যক্রম", href: "/impact", icon: HandHeart },
  { label: "যাকাত", href: "/zakat", icon: Calculator },
  { label: "যোগাযোগ", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* ================= DESKTOP + MOBILE TOP HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          {/* LOGO */}
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#DDB875]/40 bg-white shadow-sm sm:h-14 sm:w-14">
              <img
                src={LOGO}
                alt="শাহ সুফিয়া মমতাজিয়া লোগো"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-bold text-[#064E3B] sm:text-base">
                শাহ সুফিয়া মমতাজিয়া
              </p>
              <p className="mt-1 text-[10px] font-medium tracking-wide text-gray-500 sm:text-xs">
                তহবিলে খেদমত
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                    active
                      ? "font-bold text-[#064E3B]"
                      : "text-gray-600 hover:text-[#064E3B]"
                  }`}
                >
                  {link.label}

                  {active && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#DDB875]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DONATE BUTTON */}
          <Link
            href="/donate"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D97706] px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#B86205] sm:px-5 sm:text-sm"
          >
            <Heart size={16} fill="currentColor" />
            <span>দান করুন</span>
          </Link>
        </div>
      </header>

      {/* ================= MOBILE BOTTOM NAVBAR ================= */}
      <nav className="fixed bottom-0 left-0 right-0 z-[100] border-t border-gray-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-6 items-center px-1 py-2">
          {mobileLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-all duration-200 ${
                  active
                    ? "text-[#064E3B]"
                    : "text-gray-400 hover:text-[#064E3B]"
                }`}
              >
                {active && (
                  <span className="absolute -top-2 h-0.5 w-7 rounded-full bg-[#D97706]" />
                )}

                <span
                  className={`flex h-8 w-9 items-center justify-center rounded-xl transition ${
                    active ? "bg-[#064E3B]/10" : ""
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.5 : 1.8}
                  />
                </span>

                <span
                  className={`whitespace-nowrap text-[9px] font-semibold ${
                    active ? "text-[#064E3B]" : "text-gray-500"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}

          {/* MORE MENU */}
          <button
            type="button"
            onClick={() => setMoreOpen(!moreOpen)}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition ${
              moreOpen ? "text-[#064E3B]" : "text-gray-400"
            }`}
          >
            <span
              className={`flex h-8 w-9 items-center justify-center rounded-xl ${
                moreOpen ? "bg-[#064E3B]/10" : ""
              }`}
            >
              {moreOpen ? <X size={20} /> : <Menu size={20} />}
            </span>
            <span className="text-[9px] font-semibold">আরও</span>
          </button>
        </div>

        {/* MORE MENU POPUP */}
        {moreOpen && (
          <div className="absolute bottom-full left-0 right-0 border-t border-gray-100 bg-white p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
            <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
              <Link
                href="/about"
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-xl p-3 text-sm font-semibold ${
                  isActive("/about")
                    ? "bg-[#064E3B]/10 text-[#064E3B]"
                    : "bg-gray-50 text-gray-600"
                }`}
              >
                <Info size={19} />
                আমাদের সম্পর্কে
              </Link>

              <Link
                href="/transparency"
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-xl p-3 text-sm font-semibold ${
                  isActive("/transparency")
                    ? "bg-[#064E3B]/10 text-[#064E3B]"
                    : "bg-gray-50 text-gray-600"
                }`}
              >
                <ShieldCheck size={19} />
                স্বচ্ছতা
              </Link>

              <Link
                href="/donate"
                onClick={() => setMoreOpen(false)}
                className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#D97706] p-3 text-sm font-bold text-white"
              >
                <Heart size={18} fill="currentColor" />
                এখনই দান করুন
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
// ;jkljlkj