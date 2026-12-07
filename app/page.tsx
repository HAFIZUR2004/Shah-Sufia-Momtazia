
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
  GraduationCap,
  HeartPulse,
  BookOpen,
  Eye,
  FileCheck,
  CalendarDays,
  MapPin,
  Droplets,
  Utensils,
  HandHeart,
  ChevronRight,
  CheckCircle2,
  Quote,
  Menu,
  X,
} from "lucide-react";

const images = {
  children:
    "https://i.ibb.co.com/Q3ZFzKpS/images-1.jpg",
  education:
    "https://i.ibb.co.com/hJbC3PkH/images.jpg",
  water:
    "https://i.ibb.co.com/cKJrn8pN/rohingya-water-pump-2026-1-1024x576.jpg",
  food:
    "https://i.ibb.co.com/JF3yrs9K/000-9-GJ2-LU.webp",
};

const funds = [
  {
    title: "যাকাত তহবিল",
    subtitle: "ZAKAT FUND",
    desc: "দরিদ্র ও অসহায় পরিবারের স্বাবলম্বী জীবনের জন্য শরীয়াহ সম্মত যাকাত বণ্টন।",
    image: images.food,
    raised: "১২,৫০,০০০",
    goal: "২০,০০,০০০",
    progress: 63,
  },
  {
    title: "এতিম ও শিশু কল্যাণ",
    subtitle: "CHILD WELFARE",
    desc: "এতিম শিশুদের শিক্ষা, পুষ্টি, নিরাপদ আশ্রয় ও সুন্দর ভবিষ্যৎ নিশ্চিতকরণ।",
    image: images.children,
    raised: "৭,৮০,০০০",
    goal: "১৫,০০,০০০",
    progress: 52,
  },
  {
    title: "বিশুদ্ধ পানি প্রকল্প",
    subtitle: "CLEAN WATER",
    desc: "সুবিধাবঞ্চিত মানুষের জন্য নিরাপদ পানির উৎস ও সুপেয় পানির ব্যবস্থা।",
    image: images.water,
    raised: "৫,৬০,০০০",
    goal: "১০,০০,০০০",
    progress: 56,
  },
  {
    title: "মানবিক খাদ্য সহায়তা",
    subtitle: "FOOD ASSISTANCE",
    desc: "ক্ষুধার্ত ও অসহায় মানুষের পাশে দাঁড়াতে নিয়মিত খাদ্য সহায়তা।",
    image: images.food,
    raised: "৪,২০,০০০",
    goal: "৮,০০,০০০",
    progress: 53,
  },
];

const activities = [
  {
    title: "শিশুদের শিক্ষা ও কল্যাণ কার্যক্রম",
    date: "১৫ ডিসেম্বর ২০২৪",
    tag: "শিক্ষা",
    location: "বাংলাদেশ",
    image: images.children,
  },
  {
    title: "সুবিধাবঞ্চিত শিশুদের সামাজিক কার্যক্রম",
    date: "০৮ ডিসেম্বর ২০২৪",
    tag: "সমাজসেবা",
    location: "বাংলাদেশ",
    image: images.education,
  },
  {
    title: "বিশুদ্ধ পানি সরবরাহ প্রকল্প",
    date: "২৫ নভেম্বর ২০২৪",
    tag: "মানবিক সহায়তা",
    location: "বাংলাদেশ",
    image: images.water,
  },
];

const impact = [
  {
    icon: Users,
    number: "৫০,০০০+",
    title: "পরিবারে খাদ্য সহায়তা",
  },
  {
    icon: GraduationCap,
    number: "১,২০০+",
    title: "শিক্ষার্থী ও এতিম বৃত্তি",
  },
  {
    icon: HeartPulse,
    number: "৩,৫০০+",
    title: "রোগীকে চিকিৎসা অনুদান",
  },
  {
    icon: ShieldCheck,
    number: "১০০%",
    title: "শরীয়াহ নিরীক্ষিত বণ্টন",
  },
];

const categories = [
  "যাকাত",
  "সদকা",
  "এতিম তহবিল",
  "সাধারণ অনুদান",
];

const amounts = [500, 1000, 5000, 10000];

export default function Home() {
  const [category, setCategory] = useState("সাধারণ অনুদান");
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const finalAmount = customAmount
    ? Number(customAmount)
    : amount;

  const paymentUrl = `/payment?category=${encodeURIComponent(
    category
  )}&amount=${finalAmount}`;

  return (
    <main className="overflow-hidden bg-[#F8F8F3] text-[#173C32]">

      {/* HERO */}
      <section className="relative bg-[#103D30] text-white">
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* HERO TEXT */}
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-[#EACB8B] backdrop-blur">
                <ShieldCheck size={15} />
                ১০০% শরীয়াহ সম্মত ও স্বচ্ছ সেবামূলক উদ্যোগ
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.35] tracking-tight sm:text-5xl lg:text-[60px]">
                মানুষের পাশে দাঁড়ানোই
                <span className="block text-[#E8BD72]">
                  আমাদের সবচেয়ে বড় অর্জন।
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
                মানবতার কল্যাণে আপনার প্রতিটি ছোট উদ্যোগ
                হতে পারে একটি বড় পরিবর্তনের সূচনা।
                আসুন, অসহায় মানুষের মুখে হাসি ফোটাতে
                একসাথে কাজ করি।
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/payment"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#E6B96D] px-8 py-4 font-bold text-[#173C32] transition hover:-translate-y-1 hover:bg-white"
                >
                  <Heart size={19} />
                  এখনই দান করুন
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-8 py-4 font-semibold transition hover:bg-white hover:text-[#173C32]"
                >
                  আমাদের সম্পর্কে
                  <ChevronRight size={18} />
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-8">
                <div className="flex -space-x-3">
                  {[images.children, images.education, images.food].map(
                    (src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="মানবিক কার্যক্রম"
                        className="h-11 w-11 rounded-full border-[3px] border-[#103D30] object-cover"
                      />
                    )
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold">মানবতার সেবায় একসাথে</p>
                  <p className="mt-1 text-xs text-white/55">
                    আপনার সহযোগিতাই আমাদের শক্তি
                  </p>
                </div>
              </div>
            </div>

            {/* HERO IMAGE COLLAGE */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full border border-[#E6B96D]/30" />
              <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#E6B96D]/10 blur-2xl" />

              <div className="relative grid grid-cols-[1.2fr_0.8fr] gap-3">
                <div className="relative h-[390px] overflow-hidden rounded-t-[120px] rounded-b-3xl sm:h-[470px]">
                  <img
                    src={images.children}
                    alt="শিশুদের কল্যাণ"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#103D30]/70 to-transparent" />
                  <div className="absolute bottom-7 left-6">
                    <p className="text-xs font-semibold tracking-[3px] text-[#E6B96D]">
                      OUR MISSION
                    </p>
                    <p className="mt-2 text-2xl font-bold">
                      মানবতার জয়গান
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-12">
                  <div className="h-[205px] overflow-hidden rounded-3xl">
                    <img
                      src={images.water}
                      alt="বিশুদ্ধ পানির প্রকল্প"
                      className="h-full w-full object-cover transition duration-700 hover:scale-110"
                    />
                  </div>

                  <div className="h-[205px] overflow-hidden rounded-3xl">
                    <img
                      src={images.food}
                      alt="খাদ্য সহায়তা"
                      className="h-full w-full object-cover transition duration-700 hover:scale-110"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-7 left-5 rounded-2xl border border-white/20 bg-white p-5 text-[#173C32] shadow-2xl sm:left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6B96D]/20">
                    <HandHeart className="text-[#A87932]" size={25} />
                  </div>
                  <div>
                    <p className="text-xl font-bold">মানবতার সেবা</p>
                    <p className="text-xs text-gray-500">
                      প্রতিটি মানুষের জন্য
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#E6B96D] via-white/40 to-transparent" />
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 md:grid-cols-4 lg:px-8">
          {[
            "স্বচ্ছ আর্থিক ব্যবস্থাপনা",
            "শরীয়াহ ভিত্তিক পরিচালনা",
            "সরাসরি মানবিক সহায়তা",
            "জবাবদিহিতামূলক কার্যক্রম",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <CheckCircle2
                size={19}
                className="shrink-0 text-[#B58B4B]"
              />
              <span className="text-xs font-semibold text-[#25483D] sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* IMPACT */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold tracking-[4px] text-[#B58B4B]">
              OUR IMPACT
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              আমাদের কার্যক্রমের প্রভাব
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              দীর্ঘদিনের নিরলস প্রচেষ্টা ও আপনাদের সহযোগিতায়
              অসংখ্য মানুষের জীবনে পরিবর্তন এসেছে।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {impact.map((item, i) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-gray-100 bg-[#F8F8F3] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#D8BD8C] hover:bg-[#103D30] sm:p-8"
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8D7B5]/40 text-[#A87932] transition group-hover:bg-white/10 group-hover:text-[#E6B96D]">
                  <item.icon size={24} />
                </div>
                <p className="text-3xl font-bold text-[#173C32] transition group-hover:text-white sm:text-4xl">
                  {item.number}
                </p>
                <p className="mt-3 text-xs font-medium text-gray-500 transition group-hover:text-white/65 sm:text-sm">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DONATION FUNDS */}
      <section className="bg-[#F3F3EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[4px] text-[#B58B4B]">
                MAKE A DIFFERENCE
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                আপনার দান পৌঁছে দিন
                <span className="block text-[#A87932]">
                  প্রয়োজনের জায়গায়
                </span>
              </h2>
            </div>

            <Link
              href="/funds"
              className="group flex items-center gap-2 border-b border-[#173C32] pb-2 text-sm font-bold transition hover:text-[#B58B4B]"
            >
              সব তহবিল দেখুন
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {funds.map((fund) => (
              <article
                key={fund.title}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={fund.image}
                    alt={fund.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-[10px] font-bold tracking-[3px] text-white">
                    {fund.subtitle}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold">{fund.title}</h3>
                  <p className="mt-3 min-h-[60px] text-xs leading-6 text-gray-500">
                    {fund.desc}
                  </p>

                  <div className="mt-5 flex justify-between text-xs">
                    <div>
                      <p className="text-gray-400">সংগৃহীত</p>
                      <p className="mt-1 font-bold text-[#173C32]">
                        ৳{fund.raised}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400">লক্ষ্যমাত্রা</p>
                      <p className="mt-1 font-bold text-[#173C32]">
                        ৳{fund.goal}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-[#B58B4B]"
                      style={{ width: `${fund.progress}%` }}
                    />
                  </div>

                  <Link
                    href="/payment"
                    className="mt-6 flex items-center justify-between rounded-xl bg-[#103D30] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B58B4B]"
                  >
                    দান করুন
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK DONATION */}
      <section className="relative overflow-hidden bg-[#103D30] py-20 text-white lg:py-24">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-48 -left-40 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[4px] text-[#E6B96D]">
              YOUR CONTRIBUTION MATTERS
            </p>

            <h2 className="text-3xl font-bold leading-relaxed sm:text-5xl">
              আপনার সামান্য
              <span className="block text-[#E6B96D]">
                সহযোগিতাও
              </span>
              বদলে দিতে পারে একটি জীবন।
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/65">
              দান করুন আপনার সামর্থ্য অনুযায়ী।
              আপনার অনুদান হতে পারে কারও খাবার,
              কারও চিকিৎসা কিংবা একটি শিশুর শিক্ষার সুযোগ।
            </p>

            <div className="mt-9 flex items-center gap-3 text-sm text-[#E6B96D]">
              <ShieldCheck size={21} />
              নিরাপদ ও স্বচ্ছ অনুদান ব্যবস্থা
            </div>
          </div>

          <div className="rounded-3xl bg-white p-7 text-[#173C32] shadow-2xl sm:p-9">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[3px] text-[#B58B4B]">
                  QUICK DONATION
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  দ্রুত অনুদান
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D7B5]/40 text-[#A87932]">
                <Heart size={24} />
              </div>
            </div>

            <p className="mb-3 text-xs font-bold text-gray-500">
              অনুদানের খাত নির্বাচন করুন
            </p>

            <div className="grid grid-cols-2 gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                    category === item
                      ? "border-[#103D30] bg-[#103D30] text-white"
                      : "border-gray-200 bg-gray-50 hover:border-[#B58B4B]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="mb-3 mt-7 text-xs font-bold text-gray-500">
              অনুদানের পরিমাণ নির্বাচন করুন
            </p>

            <div className="grid grid-cols-4 gap-2">
              {amounts.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setAmount(item);
                    setCustomAmount("");
                  }}
                  className={`rounded-xl border py-3 text-xs font-bold transition sm:text-sm ${
                    amount === item && !customAmount
                      ? "border-[#B58B4B] bg-[#E8D7B5]/50 text-[#173C32]"
                      : "border-gray-200 bg-gray-50 hover:border-[#B58B4B]"
                  }`}
                >
                  {item.toLocaleString("en-US")}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-xs font-bold text-gray-500">
                নিজের পছন্দমতো পরিমাণ লিখুন
              </label>
              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#B58B4B]">
                <span className="text-lg font-bold">৳</span>
                <input
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="অনুদানের পরিমাণ"
                  className="w-full bg-transparent px-3 py-4 font-semibold outline-none"
                />
              </div>
            </div>

            <Link
              href={
                finalAmount > 0 && Number.isFinite(finalAmount)
                  ? paymentUrl
                  : "/payment"
              }
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#103D30] py-4 font-bold text-white transition hover:bg-[#B58B4B]"
            >
              পরবর্তী ধাপ
              <ArrowRight size={19} />
            </Link>

            <p className="mt-4 text-center text-[11px] text-gray-400">
              নিরাপদ পেমেন্ট: বিকাশ, নগদ, রকেট ও কার্ড
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">

          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="mt-12 overflow-hidden rounded-2xl">
                <img
                  src={images.education}
                  alt="শিশুদের শিক্ষা"
                  className="h-[280px] w-full object-cover sm:h-[350px]"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={images.food}
                  alt="মানবিক সহায়তা"
                  className="h-[280px] w-full object-cover sm:h-[350px]"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 left-1/2 w-[80%] -translate-x-1/2 rounded-2xl bg-[#103D30] p-6 text-center text-white shadow-xl">
              <p className="text-3xl font-bold text-[#E6B96D]">
                ২০+
              </p>
              <p className="mt-1 text-xs text-white/70">
                বছরের সেবার অভিজ্ঞতা
              </p>
            </div>
          </div>

          <div className="pt-8 lg:pt-0">
            <p className="mb-4 text-xs font-bold tracking-[4px] text-[#B58B4B]">
              WHO WE ARE
            </p>

            <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
              কেন শাহ সুফিয়া মমতাজিয়া তহবিল
              <span className="text-[#A87932]">
                {" "}অনন্য?
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-500">
              আঞ্জুমানের দীর্ঘদিনের সমাজসেবামূলক ইতিহাস
              ও শাহ সুফিয়া মমতাজিয়ার আদর্শের ভিত্তিতে
              প্রতিষ্ঠিত এই তহবিল অসহায় মানুষের
              পুনর্বাসন, শিক্ষা সহায়তা, চিকিৎসা সেবা
              ও দুর্যোগ ত্রাণে সক্রিয় ভূমিকা রাখছে।
            </p>

            <div className="mt-9 space-y-7">
              {[
                {
                  icon: BookOpen,
                  title: "দ্বীনি ও নৈতিক ভিত্তি",
                  desc: "আঞ্জুমানের আধ্যাত্মিক ঐতিহ্য অনুসরণ করে পরিচালিত।",
                },
                {
                  icon: Users,
                  title: "মধ্যস্বত্বভোগীহীন সেবা",
                  desc: "প্রকৃত হকদার চিহ্নিত করে সরাসরি সহায়তা পৌঁছে দেওয়া হয়।",
                },
                {
                  icon: ShieldCheck,
                  title: "শরীয়াহ ভিত্তিক ব্যয়",
                  desc: "প্রাজ্ঞ আলেমদের দিকনির্দেশনায় পৃথক তহবিল পরিচালনা।",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8D7B5]/40 text-[#A87932]">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#103D30] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#B58B4B]"
            >
              আরও জানুন
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WATER PROJECT FEATURE */}
      <section className="bg-[#F3F3EC] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-[#153D32] lg:grid-cols-2">
            <div className="relative min-h-[300px] lg:min-h-[470px]">
              <img
                src={images.water}
                alt="বিশুদ্ধ পানির ব্যবস্থা"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>

            <div className="flex flex-col justify-center p-8 text-white sm:p-12 lg:p-16">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6B96D]/15 text-[#E6B96D]">
                <Droplets size={28} />
              </div>

              <p className="text-xs font-bold tracking-[3px] text-[#E6B96D]">
                CLEAN WATER INITIATIVE
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-snug sm:text-4xl">
                বিশুদ্ধ পানি
                <span className="block text-[#E6B96D]">
                  প্রতিটি মানুষের অধিকার
                </span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-white/65">
                নিরাপদ পানির অভাবে যেন কোনো মানুষ কষ্ট না পায়।
                সুবিধাবঞ্চিত এলাকায় সুপেয় পানির ব্যবস্থা
                নিশ্চিত করতে আপনার সহযোগিতা প্রয়োজন।
              </p>

              <Link
                href="/payment"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#E6B96D] px-7 py-4 text-sm font-bold text-[#173C32] transition hover:bg-white"
              >
                এই উদ্যোগে সহযোগিতা করুন
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[4px] text-[#B58B4B]">
                OUR ACTIVITIES
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                আমাদের সাম্প্রতিক কার্যক্রম
              </h2>
            </div>

            <Link
              href="/impact"
              className="flex items-center gap-2 text-sm font-bold hover:text-[#B58B4B]"
            >
              সব কার্যক্রম
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {activities.map((activity) => (
              <article
                key={activity.title}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-[#173C32]">
                    {activity.tag}
                  </span>
                </div>

                <div className="p-6">
                  <div className="mb-4 flex flex-wrap gap-4 text-[11px] text-gray-400">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={14} />
                      {activity.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={14} />
                      {activity.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-relaxed">
                    {activity.title}
                  </h3>

                  <Link
                    href="/impact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#A87932] transition hover:gap-4"
                  >
                    বিস্তারিত পড়ুন
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPARENCY */}
      <section className="bg-[#103D30] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold tracking-[4px] text-[#E6B96D]">
              TRANSPARENCY & TRUST
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              বিশ্বাসই আমাদের সবচেয়ে বড় সম্পদ
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/60">
              আপনার প্রতিটি অনুদান সঠিক খাতে ও সঠিক
              হকদারের কাছে পৌঁছে দেওয়াই আমাদের অঙ্গীকার।
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "শরীয়াহ ভিত্তিক ব্যয়",
                desc: "প্রাজ্ঞ আলেম ও বিশেষজ্ঞদের দিকনির্দেশনায় তহবিল পরিচালনা।",
              },
              {
                icon: Eye,
                title: "সরাসরি উপকারভোগী নির্বাচন",
                desc: "প্রকৃত হকদার চিহ্নিত করে সরাসরি সহায়তা প্রদান।",
              },
              {
                icon: FileCheck,
                title: "আর্থিক জবাবদিহিতা",
                desc: "প্রতিটি অনুদানের হিসাব ও স্বচ্ছ আর্থিক ব্যবস্থাপনা।",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-[#E6B96D]/50 hover:bg-white/[0.08]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6B96D]/15 text-[#E6B96D]">
                  <item.icon size={26} />
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F3F3EC] px-5 py-20 lg:py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white px-7 py-14 text-center shadow-sm sm:px-16">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8D7B5]/40 text-[#A87932]">
            <HandHeart size={30} />
          </div>

          <p className="text-xs font-bold tracking-[4px] text-[#B58B4B]">
            BE A PART OF THE CHANGE
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-snug sm:text-5xl">
            আসুন, একসাথে গড়ে তুলি
            <span className="block text-[#A87932]">
              মানবতার সুন্দর পৃথিবী।
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500">
            আপনার একটি ছোট অনুদানও কারও জীবনে
            বড় পরিবর্তন নিয়ে আসতে পারে।
            আজই মানবতার এই যাত্রায় অংশ নিন।
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/payment"
              className="inline-flex items-center gap-3 rounded-full bg-[#103D30] px-9 py-4 text-sm font-bold text-white transition hover:bg-[#B58B4B]"
            >
              <Heart size={18} />
              এখনই অনুদান দিন
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-gray-200 px-9 py-4 text-sm font-bold transition hover:border-[#103D30]"
            >
              যোগাযোগ করুন
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
