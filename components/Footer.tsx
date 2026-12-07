
import Link from "next/link";

import {
  Heart,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const quickLinks = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "আমাদের কার্যক্রম", href: "/impact" },
  { label: "সকল তহবিল", href: "/funds" },
  { label: "যোগাযোগ", href: "/contact" },
];

const donationLinks = [
  { label: "যাকাত তহবিল", href: "/funds" },
  { label: "সদকা", href: "/funds" },
  { label: "এতিম ও শিশু কল্যাণ", href: "/funds" },
  { label: "চিকিৎসা সহায়তা", href: "/funds" },
  { label: "এখনই দান করুন", href: "/payment" },
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: FaYoutube,
    href: "https://youtube.com",
    label: "YouTube",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B2E25] text-white">
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "25px 25px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* TOP CTA */}
        <div className="relative -mt-1 overflow-hidden rounded-b-3xl bg-[#DDB875] px-7 py-10 text-[#173C32] sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full border border-[#173C32]/10" />

          <div className="relative">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[3px]">
              <HeartHandshake size={17} />
              JOIN OUR MISSION
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              মানবতার সেবায় আপনিও অংশ নিন।
            </h2>

            <p className="mt-2 text-sm text-[#173C32]/70">
              আপনার সহযোগিতায় বদলে যেতে পারে একটি জীবন।
            </p>
          </div>

          <Link
            href="/payment"
            className="relative mt-7 inline-flex items-center gap-3 rounded-full bg-[#103D30] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#103D30] lg:mt-0"
          >
            এখনই দান করুন
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* MAIN FOOTER */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr] lg:gap-10 lg:py-20">
          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDB875] text-[#103D30]">
                <HeartHandshake size={30} />
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  শাহ সুফিয়া মমতাজিয়া
                </h3>

                <p className="mt-1 text-[10px] font-semibold tracking-[2px] text-[#DDB875]">
                  HUMANITY & WELFARE FUND
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-white/60">
              আঞ্জুমানের সরাসরি তত্ত্বাবধানে পরিচালিত
              একটি মানবিক ও সেবামূলক উদ্যোগ।
              অসহায় মানুষের কল্যাণ, শিক্ষা, চিকিৎসা
              ও পুনর্বাসনে আমরা প্রতিশ্রুতিবদ্ধ।
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition duration-300 hover:border-[#DDB875] hover:bg-[#DDB875] hover:text-[#103D30]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-base font-bold">
              গুরুত্বপূর্ণ লিংক
            </h3>

            <div className="mb-5 h-0.5 w-10 bg-[#DDB875]" />

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-[#DDB875]"
                  >
                    <ArrowRight
                      size={13}
                      className="text-[#DDB875] transition group-hover:translate-x-1"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DONATION */}
          <div>
            <h3 className="mb-7 text-base font-bold">
              অনুদানের খাত
            </h3>

            <div className="mb-5 h-0.5 w-10 bg-[#DDB875]" />

            <ul className="space-y-4">
              {donationLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-[#DDB875]"
                  >
                    <ArrowRight
                      size={13}
                      className="text-[#DDB875] transition group-hover:translate-x-1"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-7 text-base font-bold">
              যোগাযোগ করুন
            </h3>

            <div className="mb-5 h-0.5 w-10 bg-[#DDB875]" />

            <div className="space-y-6">
              {/* ADDRESS */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#DDB875]">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-xs text-white/40">ঠিকানা</p>
                  <p className="mt-1 text-sm leading-6 text-white/75">
                    অফিসের ঠিকানা এখানে যুক্ত করুন
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#DDB875]">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-xs text-white/40">ফোন</p>

                  <a
                    href="tel:+8801XXXXXXXXX"
                    className="mt-1 block text-sm text-white/75 transition hover:text-[#DDB875]"
                  >
                    +880 1XXXXXXXXX
                  </a>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#DDB875]">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs text-white/40">ইমেইল</p>

                  <a
                    href="mailto:info@example.com"
                    className="mt-1 block break-all text-sm text-white/75 transition hover:text-[#DDB875]"
                  >
                    info@example.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TRUST BAR */}
        <div className="flex flex-col items-center justify-between gap-4 border-y border-white/10 py-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#DDB875]" size={20} />

            <p className="text-xs text-white/60">
              স্বচ্ছতা, সততা ও জবাবদিহিতায় আমরা প্রতিশ্রুতিবদ্ধ।
            </p>
          </div>

          <Link
            href="/about"
            className="flex items-center gap-2 text-xs font-semibold text-[#DDB875] transition hover:text-white"
          >
            আমাদের অঙ্গীকার
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* COPYRIGHT */}
        {/* COPYRIGHT */}
<div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
  <p className="text-xs text-white/40">
    © ২০২৬ শাহ সুফিয়া মমতাজিয়া তহবিল।
    সর্বস্বত্ব সংরক্ষিত।
  </p>

  <p className="flex items-center gap-1.5 text-xs text-white/40">
    Made with
    <Heart
      size={13}
      fill="#DDB875"
      className="text-[#DDB875]"
    />
    for Humanity
  </p>
</div>
      </div>
    </footer>
  );
}
