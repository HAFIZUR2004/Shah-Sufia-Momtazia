
import Link from "next/link";
import {
  Calendar,
  MapPin,
  ArrowUpRight,
  HeartHandshake,
  Images,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    title: "শীতবস্ত্র বিতরণ ২০২৪",
    location: "সিলেট, বাংলাদেশ",
    date: "১৫ ডিসেম্বর ২০২৪",
    desc: "প্রত্যন্ত গ্রামে ৫০০ দুস্থ পরিবারের মাঝে শীতবস্ত্র বিতরণ সম্পন্ন হয়েছে।",
    img: "https://i.ibb.co.com/dwpybHck/images-3.jpg",
    category: "মানবিক সহায়তা",
  },
  {
    title: "বিনামূল্যে চিকিৎসা ক্যাম্প",
    location: "মৌলভীবাজার",
    date: "৮ ডিসেম্বর ২০২৪",
    desc: "৮০০ রোগীকে বিনামূল্যে চিকিৎসা সেবা ও প্রয়োজনীয় ওষুধ প্রদান করা হয়েছে।",
    img: "https://i.ibb.co.com/MxGWtB0j/Whats-App-Image-2025-12-02-at-10-14-51-AM-1.jpg",
    category: "স্বাস্থ্যসেবা",
  },
  {
    title: "বিশুদ্ধ পানির টিউবওয়েল",
    location: "হবিগঞ্জ",
    date: "২৫ নভেম্বর ২০২৪",
    desc: "আর্সেনিকমুক্ত বিশুদ্ধ পানির ২০টি গভীর নলকূপ স্থাপন করা হয়েছে।",
    img: "https://i.ibb.co.com/bjck1JQ6/images-4.jpg",
    category: "জনকল্যাণ",
  },
  {
    title: "এতিমখানা পুনর্গঠন",
    location: "সুনামগঞ্জ",
    date: "১০ নভেম্বর ২০২৪",
    desc: "৫০ এতিম শিশুর আবাসন ও শিক্ষার মান উন্নয়নে নতুন ভবন নির্মাণ।",
    img: "https://i.ibb.co.com/x8GbYF0T/images-5.jpg",
    category: "শিক্ষা ও শিশু কল্যাণ",
  },
];

const galleryImage =
  "https://i.ibb.co.com/Dgj4QHqN/images-2.jpg";

export default function ImpactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8FAF8]">
      {/* HERO */}
      <section className="relative isolate min-h-[460px] overflow-hidden bg-[#082D24]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${galleryImage})` }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06291F]/95 via-[#06291F]/80 to-[#06291F]/40" />

        <div className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="mx-auto flex min-h-[460px] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DDB875]/40 bg-[#DDB875]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#E9C98F]">
              <HeartHandshake size={16} />
              আমাদের মানবিক উদ্যোগ
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              আমাদের কার্যক্রম
              <span className="block text-[#DDB875]">
                ও প্রভাব
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              মানুষের কল্যাণে আমাদের প্রতিটি উদ্যোগ একটি সুন্দর
              সমাজ গঠনের প্রত্যয়। মানবসেবা, শিক্ষা, চিকিৎসা ও
              জনকল্যাণমূলক কার্যক্রমের মাধ্যমে আমরা মানুষের
              পাশে থাকার চেষ্টা করি।
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/funds"
                className="inline-flex items-center gap-2 rounded-full bg-[#DDB875] px-7 py-3.5 text-sm font-bold text-[#103D30] transition hover:bg-white"
              >
                আমাদের তহবিল দেখুন
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                আমাদের সম্পর্কে
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-[#B58A45]">
              <span className="h-0.5 w-8 bg-[#B58A45]" />
              OUR ACTIVITIES
            </div>

            <h2 className="text-3xl font-bold text-[#103D30] sm:text-4xl">
              মানুষের জন্য আমাদের উদ্যোগ
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-500">
              মাঠপর্যায়ে পরিচালিত বিভিন্ন মানবিক ও
              কল্যাণমূলক কার্যক্রমের কিছু চিত্র তুলে ধরা হলো।
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#103D30]">
            <Images size={20} className="text-[#B58A45]" />
            আমাদের কার্যক্রমের চিত্র
          </div>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(15,46,37,0.04)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,46,37,0.12)]"
            >
              {/* IMAGE */}
              <div className="relative h-[260px] overflow-hidden sm:h-[300px]">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5" />

                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  {project.category}
                </span>

                <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#DDB875] text-[#103D30] transition duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={21} />
                </span>

                <span className="absolute bottom-5 left-5 text-sm font-bold text-white/90">
                  PROJECT 0{index + 1}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#B58A45]" />
                    {project.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <Calendar size={15} className="text-[#B58A45]" />
                    {project.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#103D30] transition group-hover:text-[#B58A45] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-slate-500">
                  {project.desc}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#103D30]">
                    মানবতার সেবায়
                    <ArrowUpRight
                      size={16}
                      className="text-[#B58A45]"
                    />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURED IMAGE SECTION */}
      <section className="relative overflow-hidden bg-[#0B2E25]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <div className="mb-5 flex items-center gap-2 text-xs font-bold tracking-[3px] text-[#DDB875]">
              <ShieldCheck size={18} />
              OUR COMMITMENT
            </div>

            <h2 className="text-3xl font-bold leading-snug text-white sm:text-4xl">
              সেবার মাধ্যমে
              <span className="text-[#DDB875]">
                {" "}মানবতার পাশে
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/65">
              মানুষের মৌলিক চাহিদা পূরণ, অসহায় মানুষের পাশে দাঁড়ানো
              এবং সমাজের কল্যাণে কাজ করাই আমাদের মূল লক্ষ্য।
              আপনাদের সহযোগিতা আমাদের এই পথচলাকে আরও
              এগিয়ে নিতে সহায়তা করে।
            </p>

            <Link
              href="/payment"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#DDB875] px-7 py-4 text-sm font-bold text-[#103D30] transition hover:bg-white"
            >
              এই উদ্যোগে অংশ নিন
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[32px] border border-[#DDB875]/20" />

            <img
              src={galleryImage}
              alt="মানবিক কার্যক্রমের চিত্র"
              loading="lazy"
              className="relative h-[300px] w-full rounded-3xl object-cover shadow-2xl sm:h-[420px]"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#DDB875] px-6 py-4 text-[#103D30] shadow-xl sm:-left-6">
              <p className="text-xs font-semibold">
                আমাদের অঙ্গীকার
              </p>
              <p className="mt-1 text-lg font-bold">
                মানবতার কল্যাণ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-3xl border border-[#DDB875]/30 bg-white px-7 py-12 text-center shadow-sm sm:px-12">
          <HeartHandshake
            size={38}
            className="mx-auto text-[#B58A45]"
          />

          <h2 className="mt-5 text-2xl font-bold text-[#103D30] sm:text-3xl">
            আপনিও হতে পারেন এই কল্যাণযাত্রার অংশ
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-500">
            আপনার সামান্য সহযোগিতাও একজন অসহায় মানুষের
            জীবনে বড় পরিবর্তন আনতে পারে।
          </p>

          <Link
            href="/payment"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#103D30] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#DDB875] hover:text-[#103D30]"
          >
            এখনই অনুদান দিন
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
